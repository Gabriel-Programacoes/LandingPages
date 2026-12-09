export type ProfileLink = {
  label: string;
  href: string;
  kind: "email" | "github" | "linkedin" | "whatsapp";
};

export type StackGroup = {
  label: string;
  items: string[];
};

export const CONTACT_EMAIL = "gabrielbarbosa.fdev@gmail.com";
export const CONTACT_WHATSAPP = "https://wa.me/5562993383691";

export const PROFILE = {
  name: "Gabriel Henrique A. S. Barbosa",
  shortName: "Gabriel Henrique",
  title: "Full-Stack Developer",
  location: "Aparecida de Goiânia, GO · Brazil",
  availability: ["Freelance", "Full-Stack & Frontend roles", "Remote collaboration"],
  positioning:
    "Full-Stack Developer focused on internal enterprise platforms, authenticated workflows (JWT/RBAC), Windows desktop apps, and process automation.",
  hero: {
    eyebrow: "Portfolio / Full-Stack Developer",
    headline: "Gabriel Henrique",
    subheadline:
      "Full-Stack Developer building enterprise web platforms, Windows desktop apps, and workflow automation.",
    supporting:
      "React, Next.js, TypeScript, Node.js, Python (FastAPI), C#/.NET, PostgreSQL, Docker, and WebGL.",
    primaryCta: "View selected work",
    secondaryCta: "Contact",
    tertiaryCta: "GitHub",
  },
  bio:
    "I am a Full-Stack Developer and Information Systems student at UFG (Federal University of Goiás) building production web platforms, desktop systems, and automated pipelines. Working across React, Next.js, TypeScript, Node.js, Python (FastAPI), and C#/.NET, I translate complex business rules into fast, reliable software.",
  about:
    "Beyond showcase landing pages, my daily work focuses on internal enterprise platforms with RBAC/JWT authentication, real-time SignalR/XMPP communication, PostgreSQL data pipelines, and automated test suites (Vitest, Pytest, Playwright).",
  specialties: [
    "Internal enterprise platforms & dashboards (RBAC/JWT, SignalR)",
    "Responsive frontend systems & WebGL/motion interfaces",
    "Windows desktop engineering (C# / .NET 10 + React WebView2)",
    "Backend APIs & data pipelines (FastAPI, PostgreSQL, Docker)",
    "Process automation & automated testing (Vitest, Pytest, Playwright)",
  ],
  stack: [
    {
      label: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Radix UI", "Framer Motion", "Three.js"],
    },
    {
      label: "Backend & Data",
      items: ["Node.js", "FastAPI", "C# / .NET", "PostgreSQL", "Supabase", "SQLAlchemy", "Prisma", "SignalR", "RBAC / JWT"],
    },
    {
      label: "Testing, DevOps & Automation",
      items: ["Python", "Vitest", "Pytest", "Playwright", "Docker", "GitHub Actions", "WebView2", "PowerShell"],
    },
  ] satisfies StackGroup[],
  links: [
    {
      label: "Email",
      href: `mailto:${CONTACT_EMAIL}`,
      kind: "email",
    },
    {
      label: "WhatsApp",
      href: CONTACT_WHATSAPP,
      kind: "whatsapp",
    },
    {
      label: "GitHub",
      href: "https://github.com/Gabriel-Programacoes",
      kind: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ghalvess/",
      kind: "linkedin",
    },
  ] satisfies ProfileLink[],
} as const;
