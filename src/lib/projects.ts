import { ProjectCapability, ProjectPreview, ProjectData } from "./i18n/types";
export { getLocalizedProjects } from "./i18n/translations";

export type { ProjectCapability, ProjectPreview };
export type Project = ProjectData;

export const PROJECTS = [
  {
    slug: "/Nexa",
    category: "B2B SaaS / Operations",
    name: "Nexa",
    description:
      "A conversion-focused SaaS platform with Aceternity-inspired light effects, product storytelling, pricing, FAQ, and WhatsApp lead flow.",
    accent: "#c7ff48",
    accentDim: "rgba(199,255,72,0.07)",
    accentBorder: "rgba(199,255,72,0.24)",
    accentGlow: "rgba(199,255,72,0.20)",
    tag: "SAAS",
    dot: "#c7ff48",
    extras: [{ label: "Contact flow", href: "/Nexa/contato" }],
    technologies: ["Next.js", "Tailwind CSS", "Aceternity UI", "WhatsApp"],
    capabilities: ["Motion", "Forms", "Product UI"],
    preview: "compliance",
    objective:
      "Deliver a complete B2B conversion journey from product positioning to qualified WhatsApp contact.",
    interaction:
      "Spotlight surfaces, luminous cards, logo marquee, accordion FAQ, responsive navigation, and pre-filled WhatsApp handoff.",
    role: "Frontend development, SaaS art direction, conversion architecture",
    proof: "Complete multi-page SaaS funnel with responsive product modules, pricing, social proof, FAQ, and contact flow.",
    strength: "Conversion-focused SaaS system",
    outcome:
      "Shows Gabriel can structure, design, and implement a complete commercial landing page with strong performance fundamentals.",
    caseStudy: {
      challenge: "Fit a broad B2B product story into a clear, credible, and conversion-oriented journey.",
      design: "Combined an editorial grid with lime system signals and restrained Aceternity-inspired light effects.",
      technical: "Built as server-rendered Next.js routes with isolated client interactions, responsive CSS, metadata, and WhatsApp integration.",
      proves: "End-to-end landing page execution across brand, product narrative, responsive UI, SEO, and lead conversion.",
    },
    complexity: { ui: 5, motion: 3, threeD: 0, backend: 1 },
  },
  {
    slug: "/SculptedSilence",
    category: "Fashion / Editorial",
    name: "Sculpted Silence",
    description:
      "A digital atelier aesthetic with hushed opulence, architectural asymmetry, and slow editorial motion language.",
    accent: "#9a948c",
    accentDim: "rgba(154,148,140,0.10)",
    accentBorder: "rgba(154,148,140,0.30)",
    accentGlow: "rgba(154,148,140,0.22)",
    tag: "ATELIER",
    dot: "#9a948c",
    extras: [],
    technologies: ["Next.js", "Tailwind CSS", "Editorial Layout", "Motion"],
    capabilities: ["Editorial", "Motion"],
    preview: "atelier",
    objective:
      "Show refined composition, restrained motion, and fashion-grade art direction in a landing page format.",
    interaction:
      "Slow reveals, image-led sections, quiet hover states, and cinematic editorial pacing.",
    role: "Frontend development, visual direction, responsive composition",
    proof: "Premium editorial interface with restrained animation and image-led storytelling.",
    strength: "Luxury-grade UI composition",
    outcome:
      "Demonstrates that Gabriel can craft refined brand experiences with precise spacing, pacing, and visual hierarchy.",
    caseStudy: {
      challenge:
        "Translate a fashion/editorial mood into a landing page that feels quiet, premium, and intentional.",
      design:
        "Used asymmetry, muted contrast, slow reveals, and spacious editorial rhythm to keep the experience elegant.",
      technical:
        "Built with Next.js, Tailwind CSS, isolated route styling, responsive sections, and motion-aware composition.",
      proves:
        "Strong visual judgment, art direction, and production frontend execution for premium brands.",
    },
    complexity: { ui: 5, motion: 3, threeD: 0, backend: 0 },
  },
  {
    slug: "/SpectralCore",
    category: "Interactive / 3D",
    name: "Spectral Core",
    description:
      "A WebGL landing page with a reactive neon core, orbital inspection controls, cinematic light, and post-processing bloom.",
    accent: "#d7ff3f",
    accentDim: "rgba(215,255,63,0.06)",
    accentBorder: "rgba(215,255,63,0.22)",
    accentGlow: "rgba(215,255,63,0.28)",
    tag: "WEBGL",
    dot: "#d7ff3f",
    extras: [],
    technologies: ["Three.js", "React Three Fiber", "Drei", "Postprocessing"],
    capabilities: ["3D", "WebGL", "Motion"],
    preview: "spectral",
    objective:
      "Prove the Hub can host immersive WebGL work with reactive materials, camera controls, and cinematic rendering.",
    interaction:
      "Hover shifts material, click charges the shell, OrbitControls inspect the object, and bloom finishes the scene.",
    role: "Creative frontend engineering, WebGL scene design, interaction logic",
    proof: "Interactive Three.js scene with camera controls, reactive material states, and post-processing.",
    strength: "Creative technology and 3D interaction",
    outcome:
      "Shows Gabriel can build beyond conventional UI and deliver immersive browser experiences with production tooling.",
    caseStudy: {
      challenge:
        "Create a project that proves technical range through an interactive WebGL scene without losing landing-page clarity.",
      design:
        "Centered the composition around a neon core with cinematic lighting, orbital inspection, and high-contrast atmosphere.",
      technical:
        "Implemented with React Three Fiber, Drei, Three.js materials, OrbitControls, and post-processing bloom.",
      proves:
        "Capability with 3D rendering, interaction design, animation timing, and advanced frontend stacks.",
    },
    complexity: { ui: 3, motion: 4, threeD: 5, backend: 0 },
  },
  {
    slug: "/DraftedObsidian",
    category: "Engineering / Portfolio",
    name: "Drafted Obsidian",
    description:
      "Spatial brutalist portfolio with a reactive coordinate lattice, spec-sheet modules, and terminal-grade system storytelling.",
    accent: "#ff3b00",
    accentDim: "rgba(255,59,0,0.09)",
    accentBorder: "rgba(255,59,0,0.3)",
    accentGlow: "rgba(255,59,0,0.25)",
    tag: "SYSTEMS",
    dot: "#ff3b00",
    extras: [],
    technologies: ["Next.js", "Tailwind CSS", "Technical UI", "Motion"],
    capabilities: ["Motion", "Product UI"],
    preview: "blueprint",
    objective:
      "Frame engineering work as a precise system, with spec-sheet structure and brutalist visual rhythm.",
    interaction:
      "Coordinate-grid effects, active system panels, dense modules, and high-contrast scan states.",
    role: "Frontend development, technical UI direction, motion system",
    proof: "Dense engineering portfolio with coordinate-grid behavior and system-style content modules.",
    strength: "Technical storytelling and interface systems",
    outcome:
      "Positions Gabriel as a developer who can present complex technical work with structure, rhythm, and confidence.",
    caseStudy: {
      challenge:
        "Make engineering work feel precise and memorable instead of relying on a generic portfolio layout.",
      design:
        "Used brutalist contrast, spec-sheet sections, active panels, and scan-like states to express system thinking.",
      technical:
        "Built as a responsive Next.js route with Tailwind CSS, motion states, and componentized interface modules.",
      proves:
        "Ability to design dense technical interfaces while preserving hierarchy and usability.",
    },
    complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
  },
  {
    slug: "/LegisFlow",
    category: "Legal Compliance",
    name: "LegisFlow",
    description:
      "Automated compliance monitoring for legal teams. Track regulatory changes, manage obligations, and stay audit-ready.",
    accent: "#4ade80",
    accentDim: "rgba(45,106,79,0.07)",
    accentBorder: "rgba(45,106,79,0.22)",
    accentGlow: "rgba(74,222,128,0.20)",
    tag: "COMPLIANCE",
    dot: "#4ade80",
    extras: [],
    technologies: ["Next.js", "Server Actions", "Zod", "Tailwind CSS"],
    capabilities: ["Forms", "Server Actions", "Compliance", "Product UI"],
    preview: "compliance",
    objective:
      "Demonstrate a credible B2B compliance workflow with validation, operational copy, and clear conversion flow.",
    interaction:
      "Lead form pipeline, server-side validation, obligation cards, and audit-ready product storytelling.",
    role: "Full-stack implementation, validation flow, B2B product UI",
    proof: "Server Action lead pipeline with Zod validation and credible compliance-oriented product copy.",
    strength: "Business workflows and conversion-focused product UI",
    outcome:
      "Shows Gabriel can connect frontend polish with backend validation and real business process requirements.",
    caseStudy: {
      challenge:
        "Present a compliance product in a way that feels credible, operational, and conversion-ready.",
      design:
        "Used clear obligation cards, audit-ready language, and restrained B2B styling to keep trust high.",
      technical:
        "Implemented form handling with Next.js Server Actions, Zod validation, typed states, and responsive UI.",
      proves:
        "Full-stack product thinking, validation discipline, and the ability to translate business rules into usable flows.",
    },
    complexity: { ui: 4, motion: 2, threeD: 0, backend: 4 },
  },
  {
    slug: "/CinematicInkConcrete",
    category: "Bookstore / Editorial",
    name: "Cinematic Ink & Concrete",
    description:
      "An atmospheric bookstore landing page with brutalist editorial typography, mechanical drag spines, and archive-grade motion.",
    accent: "#d9531e",
    accentDim: "rgba(217,83,30,0.08)",
    accentBorder: "rgba(217,83,30,0.25)",
    accentGlow: "rgba(217,83,30,0.25)",
    tag: "BOOKSTORE",
    dot: "#d9531e",
    extras: [],
    technologies: ["Next.js", "Tailwind CSS", "Editorial UI", "Image Composition"],
    capabilities: ["Editorial", "Motion"],
    preview: "books",
    objective:
      "Build a tactile cultural storefront with heavy typography, concrete texture, and archival atmosphere.",
    interaction:
      "Book-spine motion, image crops, layered panels, and warm editorial transitions.",
    role: "Frontend development, editorial UI, atmospheric art direction",
    proof: "Cultural storefront concept with tactile typography, mechanical motion, and archival visual language.",
    strength: "Editorial atmosphere and brand storytelling",
    outcome:
      "Demonstrates Gabriel's ability to adapt UI direction to a specific brand world and audience.",
    caseStudy: {
      challenge:
        "Turn a bookstore concept into a digital storefront with atmosphere, tactility, and strong editorial identity.",
      design:
        "Combined heavy typography, concrete-inspired texture, book-spine rhythm, and warm image composition.",
      technical:
        "Built with Next.js, Tailwind CSS, responsive editorial sections, and motion-led interaction details.",
      proves:
        "Ability to create differentiated brand experiences rather than template-like landing pages.",
    },
    complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
  },
  {
    slug: "/Densify",
    category: "Fitness & Nutrition",
    name: "Densify",
    description:
      "High-density workout and nutrition app. Hypertrophy results in 40-minute sessions even for impossible schedules.",
    accent: "#6aabf0",
    accentDim: "rgba(106,171,240,0.07)",
    accentBorder: "rgba(106,171,240,0.18)",
    accentGlow: "rgba(106,171,240,0.28)",
    tag: "FITNESS",
    dot: "#6aabf0",
    extras: [{ label: "Liquid Glass Comparison", href: "/comparison" }],
    technologies: ["Next.js", "Tailwind CSS", "Radix Slider", "Liquid Glass"],
    capabilities: ["Glass UI", "Product UI", "Motion"],
    preview: "glass",
    objective:
      "Present a compact fitness product with fast utility, polished controls, and a dense app-like interface.",
    interaction:
      "Calculator controls, liquid glass surfaces, comparison route, and product dashboard sections.",
    role: "Frontend development, product UI, interactive controls",
    proof: "Fitness product interface with app-like density, calculator controls, and liquid glass visual system.",
    strength: "Product polish and interactive utility",
    outcome:
      "Shows Gabriel can build commercial product pages that feel usable, modern, and conversion-oriented.",
    caseStudy: {
      challenge:
        "Present a fitness product for busy users while making the interface feel immediate, polished, and practical.",
      design:
        "Used compact product sections, soft glass surfaces, dense controls, and benefit-led content hierarchy.",
      technical:
        "Implemented interactive calculator flows, Radix Slider controls, Tailwind styling, and isolated route assets.",
      proves:
        "Skill with product UI, responsive controls, interaction states, and visual polish for commercial pages.",
    },
    complexity: { ui: 5, motion: 3, threeD: 0, backend: 0 },
  },
  {
    slug: "/AvantGarde",
    category: "Avant-Garde / Creative",
    name: "Avant-Garde Architecture",
    description:
      "A brutalist digital machine featuring collision typography, Lenis inertia physics, elastic difference cursor, and procedural WebGL noise distortion.",
    accent: "#ff4a1c",
    accentDim: "rgba(255,74,28,0.08)",
    accentBorder: "rgba(255,74,28,0.28)",
    accentGlow: "rgba(255,74,28,0.22)",
    tag: "AVANT-GARDE",
    dot: "#ff4a1c",
    extras: [],
    technologies: ["Next.js", "React Three Fiber", "GSAP ScrollTrigger", "Lenis", "Tailwind CSS"],
    capabilities: ["3D", "WebGL", "Motion", "Editorial"],
    preview: "spectral",
    objective:
      "Obliterate standard UI kits through uncompromised typography, visceral physical inertia, and WebGL computational art.",
    interaction:
      "Kinetic word unroll, elastic velocity cursor with difference blending, and chaotic-to-monolithic GSAP scroll lockup.",
    role: "Creative development, digital art direction, GLSL shader architecture",
    proof: "Award-level brutalist landing page combining heavy kinetic physics and real-time GPU procedural vertex displacement.",
    strength: "Avant-garde creative engineering",
    outcome:
      "Demonstrates high-level mastery of WebGL shaders, advanced GSAP choreography, smooth scroll inertia, and refined brutalism.",
    caseStudy: {
      challenge:
        "Break entirely free from conventional rounded card UI templates while preserving sub-millimeter precision and high performance.",
      design:
        "Collided classical Didone serif with industrial condensed grotesque over an asymmetric exposed cartesian framework in charred charcoal and raw bone.",
      technical:
        "Built with React 19, custom GLSL 3D simplex noise displacement in React Three Fiber, synchronized Lenis RAF ticker, and GSAP timeline pinning.",
      proves:
        "Capacity to architect high-concept creative engineering experiences with zero reliance on standard UI kits.",
    },
    complexity: { ui: 5, motion: 5, threeD: 4, backend: 0 },
  },
  {
    slug: "/Valmont",
    category: "Luxury Grooming / Confraria",
    name: "Valmont Barber Club",
    description:
      "A high-conversion avant-garde barbershop and membership club with dual-theme (dark/light), interactive savings calculator, and 3-step booking engine.",
    accent: "#c8963e",
    accentDim: "rgba(200,150,62,0.08)",
    accentBorder: "rgba(200,150,62,0.28)",
    accentGlow: "rgba(200,150,62,0.22)",
    tag: "BARBER",
    dot: "#c8963e",
    extras: [{ label: "Agendamento", href: "/Valmont#agendamento" }],
    technologies: [
      "Next.js",
      "Phosphor Icons",
      "Tailwind CSS",
      "SEO Schema",
      "LocalStorage",
    ],
    capabilities: ["Forms", "Product UI", "Editorial", "Motion"],
    preview: "atelier",
    objective:
      "Drive dual high-conversion funnels for new first-time clients and recurring monthly club subscriptions.",
    interaction:
      "Real-time dark/light theme switch, interactive membership savings simulator, 3-step booking flow with custom WhatsApp handoff, and live availability badge.",
    role: "Avant-garde frontend engineering, conversion funnel architecture, design system",
    proof:
      "Full bespoke luxury barbershop landing page with complete SEO metadata, LocalBusiness schema, and accessible dual-theme.",
    strength: "High-conversion luxury e-commerce & subscription architecture",
    outcome:
      "Proves ability to fuse avant-garde aesthetics with commercial conversion psychology and recurring revenue mechanics.",
    caseStudy: {
      challenge:
        "Elevate a traditional barbershop into a modern private membership club while maximizing first-visit and recurring subscriptions.",
      design:
        "Paired chiselled Roman display typography with warm amber gold, deep obsidian charcoal, hot towel rituals, and bespoke chapter layout.",
      technical:
        "Built with React 19, Phosphor Icons, dual CSS variable themes, responsive interactive booking flow, and SEO structured data.",
      proves:
        "End-to-end craftsmanship in conversion UX, responsive motion, localized copy, and brand positioning.",
    },
    complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
  },
  {
    slug: "/LexDossier",
    category: "LegalTech / Paralegal Operations",
    name: "Helena Prado • LexDossier",
    description:
      "A high-stakes paralegal portfolio and retainer landing page with live on-demand diligence simulator, confidential unmasking interactions, and Awwwards-level mobile responsiveness.",
    accent: "#38bdf8",
    accentDim: "rgba(56,189,248,0.08)",
    accentBorder: "rgba(56,189,248,0.28)",
    accentGlow: "rgba(56,189,248,0.22)",
    tag: "PARALEGAL",
    dot: "#38bdf8",
    extras: [{ label: "Simulador", href: "/LexDossier#simulador" }],
    technologies: [
      "Next.js",
      "Phosphor Icons",
      "Tailwind CSS",
      "Framer Motion",
      "SEO Schema",
    ],
    capabilities: ["Forms", "Product UI", "Editorial", "Compliance", "Motion"],
    preview: "compliance",
    objective:
      "Convert attorneys and legal directors into on-demand diligence clients and recurring monthly B2B retainers.",
    interaction:
      "Live interactive diligence utility above the fold, redacted classification unmasking, segmented dual theme switch, and mobile bottom conversion bar.",
    role: "Avant-garde frontend engineering, legal operations narrative, high-conversion architecture",
    proof:
      "Full forensic dossier portfolio with verified case studies, dual theme, JSON-LD LegalService schema, and 100% mobile touch optimization.",
    strength: "B2B legal operations conversion & avant-garde editorial UX",
    outcome:
      "Demonstrates capacity to transform bureaucratic friction into a high-speed digital command center worthy of design awards.",
    caseStudy: {
      challenge:
        "Present paralegal and corporate filing services with executive prestige while capturing both urgent one-off tasks and recurring monthly retainers.",
      design:
        "Deconstructed forensic dossier aesthetic with redacted confidential bars, optical serif Fraunces, and archival ink/cobalt tones.",
      technical:
        "Engineered with React 19, Framer Motion layout springs, real-time retainer calculator vs CLT costs, and fluid mobile ergonomics.",
      proves:
        "High-craft execution of niche professional services with complex conversion funnels and mobile perfection.",
    },
    complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
  },
  {
    slug: "/PrismCrush",
    category: "Bedazzled / Maximalist Drop",
    name: "PrismCrush",
    description:
      "A maximalist bedazzled jewelry and chrome eyewear drop with scroll-driven hero parallax, live crystal finish customizer, starburst lens flares, and numbered VIP pass flow.",
    accent: "#ff2a9d",
    accentDim: "rgba(255,42,157,0.10)",
    accentBorder: "rgba(255,42,157,0.34)",
    accentGlow: "rgba(255,42,157,0.28)",
    tag: "BEDAZZLED",
    dot: "#ff2a9d",
    extras: [{ label: "Crystal Vault", href: "/PrismCrush#vault" }],
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Phosphor Icons", "Nano Banana Assets"],
    capabilities: ["Motion", "Editorial", "Product UI", "Forms"],
    preview: "atelier",
    objective:
      "Showcase maximalist Gen-Z bedazzled art direction with real-time crystal theming, kinetic scroll choreography, and drop conversion UX.",
    interaction:
      "Scroll-driven 3D eyewear parallax, live 4-crystal finish customizer re-tinting the entire drop, interactive bag counter, and instant numbered VIP pass.",
    role: "Art direction, bespoke AI visual direction, interactive frontend engineering",
    proof: "Complete maximalist drop experience with bespoke studio jewelry assets, chrome typography, and mobile-first touch ergonomics.",
    strength: "Maximalist bedazzled art direction & scroll choreography",
    outcome:
      "Proves range far beyond minimalist SaaS by commanding bold Gen-Z maximalism, chrome specular styling, and interactive product theming.",
    caseStudy: {
      challenge:
        "Translate chaotic, hyper-specular bedazzled maximalism into a sharp, legible, 60fps commercial drop page without visual mud.",
      design:
        "Paired pitch-black void surfaces with bubblegum neon pink, liquid chrome typography, 4-point starburst flares, and custom studio jewelry photography.",
      technical:
        "Built with Next.js, Framer Motion scroll transforms, dynamic CSS custom-property theming, and zero-CLS responsive grids.",
      proves:
        "Versatile art direction and high-energy interactive commerce execution across desktop and mobile.",
    },
    complexity: { ui: 5, motion: 5, threeD: 2, backend: 0 },
  },
] satisfies Project[];

export const CAPABILITY_FILTERS: ProjectCapability[] = [
  "3D",
  "WebGL",
  "Motion",
  "Product UI",
  "Editorial",
  "Glass UI",
  "Forms",
  "Server Actions",
  "Compliance",
];
