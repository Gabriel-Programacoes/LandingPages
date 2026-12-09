import * as THREE from "three";
import type { ProjectData } from "@/lib/i18n/types";

export function slugToPreviewKey(slug: string): string {
  return slug.replace(/^\/+/, "").toLowerCase();
}

export function getPreviewImagePath(slug: string): string {
  return `/previews/${slugToPreviewKey(slug)}.png`;
}

/**
 * Generates a high-craft 1280x800 procedural gallery poster on an offscreen canvas
 * so every 3D artwork plane renders crisply immediately — and acts as a zero-asset
 * fallback when real WebP screenshots have not been captured yet.
 */
export function createProceduralProjectTexture(
  project: ProjectData,
  index: number,
  total: number
): THREE.CanvasTexture {
  const width = 1280;
  const height = 800;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  // Deep obsidian base
  ctx.fillStyle = "#07080b";
  ctx.fillRect(0, 0, width, height);

  // Subtle accent atmospheric glow
  const glow = ctx.createRadialGradient(
    width * 0.72,
    height * 0.24,
    24,
    width * 0.65,
    height * 0.35,
    width * 0.75
  );
  glow.addColorStop(0, withAlpha(project.accent, 0.32));
  glow.addColorStop(0.45, withAlpha(project.accent, 0.08));
  glow.addColorStop(1, "rgba(7, 8, 11, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Secondary bottom-left counter-glow
  const glow2 = ctx.createRadialGradient(
    width * 0.16,
    height * 0.88,
    10,
    width * 0.16,
    height * 0.88,
    width * 0.45
  );
  glow2.addColorStop(0, "rgba(255, 255, 255, 0.06)");
  glow2.addColorStop(1, "rgba(7, 8, 11, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
  ctx.lineWidth = 1;
  const step = 80;
  for (let x = step; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }
  for (let y = step; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }

  // Preview-specific sculptural motif on right side
  drawPreviewMotif(ctx, project, width, height);

  // Inner rounded gallery frame
  const pad = 48;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
  ctx.lineWidth = 1.25;
  roundRect(ctx, pad + 0.5, pad + 0.5, width - pad * 2, height - pad * 2, 34);
  ctx.stroke();

  // Top bar metadata (pure editorial typography, zero decorative bullets)
  ctx.fillStyle = project.accent;
  ctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(project.tag.toUpperCase(), pad + 28, pad + 40);

  const counterText = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
  ctx.textAlign = "right";
  ctx.fillText(counterText, width - pad - 24, pad + 40);
  ctx.textAlign = "left";

  // Horizontal divider under top bar
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.moveTo(pad, pad + 68);
  ctx.lineTo(width - pad, pad + 68);
  ctx.stroke();

  // Monumental Project Title in Synonym editorial typeface
  ctx.fillStyle = "#f4f5f7";
  const titleFont = "600 84px 'Synonym', system-ui, -apple-system, sans-serif";
  const titleLines = wrapText(ctx, project.name, 780, titleFont);
  ctx.font = titleFont;
  let titleY = height - pad - 178 - (titleLines.length - 1) * 92;
  for (const line of titleLines) {
    ctx.fillText(line, pad + 28, titleY);
    titleY += 92;
  }

  // Category & strength line
  ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
  ctx.font = "400 26px system-ui, -apple-system, sans-serif";
  ctx.fillText(truncateText(project.strength, 62), pad + 28, height - pad - 112);

  // Bottom bar
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.moveTo(pad, height - pad - 66);
  ctx.lineTo(width - pad, height - pad - 66);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
  ctx.font = "500 17px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(project.category.toUpperCase(), pad + 28, height - pad - 26);

  ctx.fillStyle = project.accent;
  ctx.textAlign = "right";
  ctx.fillText(project.slug.toUpperCase() + "  ↗", width - pad - 24, height - pad - 26);
  ctx.textAlign = "left";

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function drawPreviewMotif(
  ctx: CanvasRenderingContext2D,
  project: ProjectData,
  width: number,
  height: number
) {
  ctx.save();
  const cx = width * 0.76;
  const cy = height * 0.42;

  if (project.preview === "spectral") {
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = i === 1 ? "rgba(255,255,255,0.22)" : withAlpha(project.accent, 0.42 - i * 0.08);
      ctx.lineWidth = i === 0 ? 2 : 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 62 + i * 44, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = project.accent;
    ctx.lineWidth = 2;
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-42, -42, 84, 84);
  } else if (project.preview === "blueprint") {
    ctx.strokeStyle = withAlpha(project.accent, 0.45);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 150, cy - 105, 300, 210);
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.moveTo(cx - 150, cy);
    ctx.lineTo(cx + 150, cy);
    ctx.moveTo(cx, cy - 105);
    ctx.lineTo(cx, cy + 105);
    ctx.stroke();
    ctx.strokeStyle = project.accent;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.stroke();
  } else if (project.preview === "books") {
    const spines = [46, 36, 54, 42, 60];
    let sx = cx - 140;
    spines.forEach((w, i) => {
      const h = 190 + (i % 2) * 32;
      ctx.fillStyle = i === 2 ? withAlpha(project.accent, 0.25) : "rgba(255,255,255,0.03)";
      ctx.strokeStyle = i === 2 ? withAlpha(project.accent, 0.7) : "rgba(255,255,255,0.14)";
      ctx.lineWidth = 1.2;
      ctx.fillRect(sx, cy - h / 2, w, h);
      ctx.strokeRect(sx, cy - h / 2, w, h);
      sx += w + 10;
    });
  } else if (project.preview === "glass") {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 1 ? withAlpha(project.accent, 0.14) : "rgba(255,255,255,0.04)";
      ctx.strokeStyle = i === 1 ? withAlpha(project.accent, 0.48) : "rgba(255,255,255,0.16)";
      ctx.lineWidth = 1.5;
      roundRect(ctx, cx - 140 + i * 34, cy - 95 + i * 26, 210, 130, 24);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Editorial / atelier / compliance asymmetric composition
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - 150, cy - 110, 180, 220);
    ctx.fillStyle = withAlpha(project.accent, 0.14);
    ctx.fillRect(cx - 12, cy - 70, 165, 165);
    ctx.strokeStyle = withAlpha(project.accent, 0.65);
    ctx.strokeRect(cx - 12, cy - 70, 165, 165);
  }

  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  font: string
): string[] {
  ctx.font = font;
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function truncateText(text: string, maxLen: number): string {
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
}

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `rgba(255, 255, 255, ${alpha})`;
}

/**
 * Loads the real WebP screenshot from /previews/<slug>.webp when available;
 * resolves to null if not present so the caller keeps the procedural texture.
 */
export function loadRealProjectTexture(slug: string): Promise<THREE.Texture | null> {
  return new Promise((resolve) => {
    const loader = new THREE.TextureLoader();
    loader.load(
      getPreviewImagePath(slug),
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      () => resolve(null)
    );
  });
}
