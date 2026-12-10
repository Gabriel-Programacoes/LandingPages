"use client";

import React, { Component, memo, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ProjectData } from "@/lib/i18n/types";
import { createProceduralProjectTexture, loadRealProjectTexture } from "./projectTexture";

const PLANE_SPACING = 4.4;
const OBSIDIAN_HEX = "#050507";
const noopRaycast: THREE.Mesh["raycast"] = () => {};

const ARTWORK_VERTEX_SHADER = /* glsl */ `
  uniform float uVelocity;
  uniform float uHover;
  uniform float uTime;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float pi = 3.14159265359;
    float curveX = sin(uv.x * pi);
    float curveY = sin(uv.y * pi);

    // Kinetic cylindrical bend driven by damped scroll/drag velocity
    float clampedVel = clamp(uVelocity, -3.5, 3.5);
    pos.z -= curveX * clampedVel * 0.24;
    pos.y += curveX * clampedVel * 0.05;
    pos.z += curveY * abs(clampedVel) * 0.08;

    // Gentle hover lift
    pos.z += uHover * 0.16;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const ARTWORK_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uVelocity;
  uniform float uHover;
  uniform float uActive;
  uniform float uOpacity;
  uniform vec3 uAccent;
  uniform vec3 uFogColor;
  uniform float uFogMix;

  varying vec2 vUv;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    // Aspect-corrected (16:10) SDF rounded rectangle for sculpted curved corners
    vec2 aspect = vec2(1.6, 1.0);
    vec2 p = (vUv - 0.5) * aspect;
    float d = sdRoundedBox(p, 0.5 * aspect, 0.072);
    float shapeMask = 1.0 - smoothstep(-0.004, 0.004, d);
    if (shapeMask < 0.005) discard;

    // Subtle chromatic dispersion only during fast motion (1-tap texture read at rest for mobile GPU speed)
    float shift = clamp(abs(uVelocity) * 0.0045, 0.0, 0.011);
    vec3 color;
    if (shift > 0.0005) {
      vec2 dir = vec2(shift, shift * 0.25);
      color = vec3(
        texture2D(uTexture, vUv + dir).r,
        texture2D(uTexture, vUv).g,
        texture2D(uTexture, vUv - dir).b
      );
    } else {
      color = texture2D(uTexture, vUv).rgb;
    }

    // Subtle studio lighting boost on focused/hovered plane
    float lift = 0.88 + uActive * 0.12 + uHover * 0.08;
    color *= lift;

    // Curved specular hairline border following the rounded perimeter
    float borderMask = 1.0 - smoothstep(0.0, 0.0075, abs(d + 0.004));
    vec3 borderCol = mix(vec3(1.0), uAccent, clamp(uActive * 0.6 + uHover * 0.45, 0.0, 1.0));
    float borderStrength = mix(0.16, 0.68, clamp(uActive * 0.55 + uHover * 0.5, 0.0, 1.0));
    color = mix(color, borderCol, borderMask * borderStrength);

    // Atmospheric obsidian depth fog
    color = mix(color, uFogColor, clamp(uFogMix, 0.0, 0.92));

    gl_FragColor = vec4(color, uOpacity * shapeMask);
  }
`;

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

type ArtworkPlaneProps = {
  project: ProjectData;
  index: number;
  total: number;
  progressRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  focusedIndex: number | null;
  isPortrait: boolean;
  planeSize: [number, number];
  spacing: number;
  onSelect: (index: number) => void;
};

function ArtworkPlane({
  project,
  index,
  total,
  progressRef,
  velocityRef,
  focusedIndex,
  isPortrait,
  planeSize,
  spacing,
  onSelect,
}: ArtworkPlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const hoveredRef = useRef(false);
  const hoverSmoothRef = useRef(0);
  const timeRef = useRef(0);
  const initialProjectRef = useRef(project);

  const segs = isPortrait ? 12 : 24;
  const geometry = useMemo(
    () => new THREE.PlaneGeometry(planeSize[0], planeSize[1], segs, segs),
    [planeSize, segs]
  );

  // Keyed on project.slug so language switches never dispose/recreate GPU textures or flash WebGL
  const material = useMemo(() => {
    const baseProject = initialProjectRef.current;
    const initialTex = createProceduralProjectTexture(baseProject, index, total);
    return new THREE.ShaderMaterial({
      vertexShader: ARTWORK_VERTEX_SHADER,
      fragmentShader: ARTWORK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTexture: { value: initialTex },
        uVelocity: { value: 0 },
        uHover: { value: 0 },
        uActive: { value: 0 },
        uOpacity: { value: 1 },
        uAccent: { value: new THREE.Color(baseProject.accent) },
        uFogColor: { value: new THREE.Color(OBSIDIAN_HEX) },
        uFogMix: { value: 0 },
        uTime: { value: 0 },
      },
    });
  }, [project.slug, index, total]);

  // Redraw procedural poster once Fontshare Synonym finishes loading, and upgrade to real screenshot if available
  useEffect(() => {
    let cancelled = false;
    let hasRealTexture = false;
    let loadedTex: THREE.Texture | null = null;
    const baseProject = initialProjectRef.current;

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        if (cancelled || hasRealTexture) return;
        const refreshed = createProceduralProjectTexture(baseProject, index, total);
        const oldTex = material.uniforms.uTexture.value as THREE.Texture | null;
        material.uniforms.uTexture.value = refreshed;
        if (oldTex && oldTex !== refreshed) oldTex.dispose();
      });
    }

    loadRealProjectTexture(project.slug).then((tex) => {
      if (!tex) return;
      if (cancelled) {
        tex.dispose();
        return;
      }
      hasRealTexture = true;
      loadedTex = tex;
      const oldTex = material.uniforms.uTexture.value as THREE.Texture | null;
      material.uniforms.uTexture.value = tex;
      if (oldTex && oldTex !== tex) oldTex.dispose();
    });

    return () => {
      cancelled = true;
      if (loadedTex) loadedTex.dispose();
    };
  }, [project.slug, index, total, material]);

  // Dispose GPU geometry, material, and texture on unmount
  useEffect(() => {
    return () => {
      const tex = material.uniforms.uTexture.value as THREE.Texture | null;
      tex?.dispose();
      material.dispose();
      geometry.dispose();
    };
  }, [geometry, material]);

  // Staggered architectural corridor coordinates
  const baseX = isPortrait ? 0 : (index % 2 === 0 ? -1 : 1) * 1.65;
  const baseY = isPortrait ? 0.36 : ((index % 3) - 1) * 0.34;

  useFrame((_, rawDelta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dt = Math.min(rawDelta, 0.05);
    timeRef.current += dt;

    // Linear spatial corridor from 0..total-1 synced to page scroll
    const offset = index - progressRef.current;
    const z = -offset * spacing;
    const focusProximity = Math.exp(-offset * offset * 0.9);

    // Glide from staggered sides into focal center as the plane reaches z = 0
    let targetX = baseX * (1 - focusProximity * 0.78);
    // On portrait phones, keep the focal artwork framed in the upper-center viewfinder above the bottom HUD
    const targetY = isPortrait
      ? 0.36 + Math.sin(timeRef.current * 0.7 + index) * 0.02
      : baseY * (1 - focusProximity * 0.72) + Math.sin(timeRef.current * 0.7 + index) * 0.03;

    // When Case Study drawer is open on desktop, frame the focused artwork cleanly to the left
    const isThisFocused = focusedIndex === index;
    if (focusedIndex !== null && !isPortrait) {
      targetX += isThisFocused ? -1.15 : -0.4;
    }

    mesh.position.set(targetX, targetY, z);

    // Subtle architectural cant that straightens at center focus
    const rotY = isPortrait ? 0 : -targetX * 0.065 * (1 - focusProximity * 0.85);
    mesh.rotation.set(0, rotY, 0);

    // Smooth hover & opacity
    const hoverTarget = hoveredRef.current ? 1 : 0;
    hoverSmoothRef.current += (hoverTarget - hoverSmoothRef.current) * (1 - Math.exp(-10 * dt));

    // Fade out gracefully as a plane passes behind the camera (z > 0.8) or deep in the tunnel
    let opacity = 1;
    const nearFadeRange = isPortrait ? 1.2 : 2.2;
    const farCullStart = isPortrait ? spacing * 1.9 : spacing * 3.6;
    const farFadeRange = isPortrait ? 2.6 : 6.0;

    if (z > 0.8) {
      opacity = Math.max(0, 1 - (z - 0.8) / nearFadeRange);
    } else if (z < -farCullStart) {
      opacity = Math.max(0, 1 - (Math.abs(z) - farCullStart) / farFadeRange);
    }
    if (focusedIndex !== null && !isThisFocused) {
      opacity *= 0.28;
    }

    const fogMix = z < 0 ? Math.min(0.88, Math.abs(z) / (spacing * 4.2)) : 0;

    mesh.visible = opacity > 0.01;
    // Prevent passed/faded planes (z > 0.75 between camera and focused card) from hijacking raycast clicks
    mesh.raycast = opacity > 0.3 && z <= 0.75 ? THREE.Mesh.prototype.raycast : noopRaycast;
    mesh.renderOrder = total - index;

    material.uniforms.uVelocity.value = velocityRef.current;
    material.uniforms.uHover.value = hoverSmoothRef.current;
    material.uniforms.uActive.value = focusProximity;
    material.uniforms.uOpacity.value = opacity;
    material.uniforms.uFogMix.value = fogMix;
    material.uniforms.uTime.value = timeRef.current;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      onPointerOver={(e) => {
        e.stopPropagation();
        hoveredRef.current = true;
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        hoveredRef.current = false;
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        if (e.delta > 8) return;
        e.stopPropagation();
        onSelect(index);
      }}
    />
  );
}

function AmbientParticles({ count = 180 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 24634.6345;
      const s3 = Math.sin(i * 39.425) * 19532.3412;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 22;
      positions[i * 3 + 1] = (r2 - 0.5) * 12;
      positions[i * 3 + 2] = -r3 * 28 + 3;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#b9c2d0",
        size: 0.032,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    []
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, rawDelta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const dt = Math.min(rawDelta, 0.05);
    pts.rotation.z += dt * 0.015;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

type GallerySceneProps = {
  projects: ProjectData[];
  targetProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  focusedIndex: number | null;
  onActiveIndexChange: (index: number) => void;
  onSelect: (index: number) => void;
};

function GalleryScene({
  projects,
  targetProgressRef,
  pointerRef,
  focusedIndex,
  onActiveIndexChange,
  onSelect,
}: GallerySceneProps) {
  const { camera, size, viewport } = useThree();
  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const lastReportedIndexRef = useRef(0);
  const isPortrait = size.width < 768;

  // Frustum-aware 16:10 plane size so portrait phones (375px-430px) never crop left/right edges
  const planeSize = useMemo<[number, number]>(() => {
    if (isPortrait) {
      const w = Math.max(1.5, Math.min(viewport.width * 0.88, 3.1));
      return [w, w / 1.6];
    }
    const w = Math.min(viewport.width * 0.54, 4.4);
    return [w, w / 1.6];
  }, [isPortrait, viewport.width]);

  const spacing = isPortrait ? 3.8 : PLANE_SPACING;

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const total = projects.length;

    // Frame-rate independent exponential damping (heavier gallery inertia so flicks feel deliberate)
    const prev = progressRef.current;
    const decay = 1 - Math.exp(-4.6 * dt);
    progressRef.current += (targetProgressRef.current - progressRef.current) * decay;

    const instantVel = dt > 0 ? (progressRef.current - prev) / dt : 0;
    velocityRef.current += (instantVel - velocityRef.current) * (1 - Math.exp(-7.5 * dt));

    // Report nearest centered artwork index only when it changes
    const nearest = Math.max(0, Math.min(total - 1, Math.round(progressRef.current)));
    if (nearest !== lastReportedIndexRef.current) {
      lastReportedIndexRef.current = nearest;
      onActiveIndexChange(nearest);
    }

    // Smooth camera parallax + subtle focus zoom
    const camDecay = 1 - Math.exp(-4.5 * dt);
    const targetCamX = focusedIndex !== null ? 0 : pointerRef.current.x * (isPortrait ? 0.08 : 0.42);
    const targetCamY = focusedIndex !== null ? 0 : -pointerRef.current.y * (isPortrait ? 0.06 : 0.24);
    const baseZ = isPortrait ? 5.0 : 4.55;
    const targetCamZ = focusedIndex !== null ? baseZ - 0.5 : baseZ;

    camera.position.x += (targetCamX - camera.position.x) * camDecay;
    camera.position.y += (targetCamY - camera.position.y) * camDecay;
    camera.position.z += (targetCamZ - camera.position.z) * camDecay;
    camera.lookAt(0, isPortrait ? 0.12 : 0, -2.5);
  });

  return (
    <>
      <color attach="background" args={[OBSIDIAN_HEX]} />
      <fogExp2 attach="fog" args={[OBSIDIAN_HEX, 0.048]} />
      <AmbientParticles count={isPortrait ? 45 : 180} />
      {projects.map((project, index) => (
        <ArtworkPlane
          key={project.slug}
          project={project}
          index={index}
          total={projects.length}
          progressRef={progressRef}
          velocityRef={velocityRef}
          focusedIndex={focusedIndex}
          isPortrait={isPortrait}
          planeSize={planeSize}
          spacing={spacing}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

export type SpatialGalleryCanvasProps = {
  projects: ProjectData[];
  targetProgressRef: React.MutableRefObject<number>;
  focusedIndex: number | null;
  paused: boolean;
  onActiveIndexChange: (index: number) => void;
  onSelectProject: (index: number) => void;
  onSwipeStep?: (delta: 1 | -1) => void;
  onWebGLUnavailable: () => void;
};

function SpatialGalleryCanvas({
  projects,
  targetProgressRef,
  focusedIndex,
  paused,
  onActiveIndexChange,
  onSelectProject,
  onSwipeStep,
  onWebGLUnavailable,
}: SpatialGalleryCanvasProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const [tabHidden, setTabHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect WebGL support upfront
  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) onWebGLUnavailable();
    } catch {
      onWebGLUnavailable();
    }
  }, [onWebGLUnavailable]);

  // Track viewport size & tab visibility for DPR cap and GPU auto-pause
  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth < 768);
    const onVisibility = () => setTabHidden(document.hidden);
    updateMobile();
    onVisibility();
    window.addEventListener("resize", updateMobile, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("resize", updateMobile);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  // Horizontal thumb swipe on mobile while preserving native vertical page scroll (touch-pan-y)
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (paused || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || paused || !onSwipeStep || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const elapsed = Date.now() - start.time;
    if (elapsed < 600 && Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      onSwipeStep(dx < 0 ? 1 : -1);
    }
  };

  const frameloop = paused || tabHidden ? "never" : "always";

  return (
    <div
      onPointerMove={onPointerMove}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="absolute inset-0 z-0 select-none touch-pan-y bg-[#050507] [-webkit-tap-highlight-color:transparent]"
      aria-label="3D Spatial Portfolio Gallery"
    >
      <CanvasErrorBoundary onError={onWebGLUnavailable}>
        <Canvas
          frameloop={frameloop}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0, 4.55], fov: 46, near: 0.1, far: 60 }}
          gl={{
            antialias: !isMobile,
            alpha: false,
            powerPreference: "high-performance",
          }}
        >
          <GalleryScene
            projects={projects}
            targetProgressRef={targetProgressRef}
            pointerRef={pointerRef}
            focusedIndex={focusedIndex}
            onActiveIndexChange={onActiveIndexChange}
            onSelect={onSelectProject}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}

export default memo(SpatialGalleryCanvas);
