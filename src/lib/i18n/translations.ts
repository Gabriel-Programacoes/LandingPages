import { Dictionary, Locale, ProfileData, ProjectCapability, ProjectData } from "./types";
import { CONTACT_EMAIL, CONTACT_WHATSAPP } from "@/lib/profile";

export const CAPABILITY_FILTERS: ProjectCapability[] = [
  "Live Product",
  "Local Business",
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

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    common: {
      worksCount: (count: number) => `${count} selected work${count !== 1 ? "s" : ""}`,
      contact: "Contact",
      close: "Close",
      language: "Language",
    },
    hero: {
      stats: {
        projects: "Projects",
        focus: "Focus",
        focusVal: "Frontend",
        mode: "Mode",
        modeVal: "Remote",
      },
    },
    profileSignal: {
      label: "Profile Signal",
      coreStack: "Core Stack",
      priorityWork: "Priority Work",
    },
    observatory: {
      eyebrow: "Selected Work Observatory",
      titleFirst: "Selected",
      titleSecond: "Work",
      description:
        "A focused selection of frontend, full-stack, product UI, and creative technology work built to show visual range, business judgment, and production execution.",
      proofSignals: {
        premiumUi: "Premium UI",
        fullstack: "Full-stack flow",
        creativeTech: "Creative tech",
      },
      allFilter: "All",
      capabilityLabels: {
        "Live Product": "Live Product",
        "Local Business": "Local Business",
        "3D": "3D",
        WebGL: "WebGL",
        Motion: "Motion",
        "Product UI": "Product UI",
        Editorial: "Editorial",
        "Glass UI": "Glass UI",
        Forms: "Forms",
        "Server Actions": "Server Actions",
        Compliance: "Compliance",
      },
      card: {
        strength: "Strength",
        role: "Role",
        viewWork: "View work",
      },
      casePanel: {
        selectedCase: "Selected Case",
        role: "Role",
        strength: "Strength",
        stack: "Stack",
        caseNotes: "Case Notes",
        challenge: "Challenge",
        design: "Design",
        technical: "Technical",
        complexity: "Complexity",
        complexityLabels: {
          ui: "UI",
          motion: "Motion",
          threeD: "3D",
          backend: "Back",
        },
        viewSelectedWork: "View selected work",
      },
    },
    about: {
      eyebrow: "About / Stack",
      titleFirst: "Interface craft,",
      titleSecond: "systems logic.",
      basedIn: "Based in",
    },
    contact: {
      eyebrow: "Contact",
      titleFirst: "Available for",
      titleSecond: "frontend work.",
      description:
        "Freelance projects, frontend roles, premium landing pages, product interfaces, and full-stack workflows.",
      emailLabel: "Email",
      gmailCompose: "Gmail compose",
      copyEmail: "Copy email",
      copied: "Copied",
    },
    footer: {
      builtWith: "Next.js · Tailwind CSS · Framer Motion · WebGL-ready metadata",
    },
  },
  "pt-BR": {
    common: {
      worksCount: (count: number) => `${count} projeto${count !== 1 ? "s" : ""} selecionado${count !== 1 ? "s" : ""}`,
      contact: "Contato",
      close: "Fechar",
      language: "Idioma",
    },
    hero: {
      stats: {
        projects: "Projetos",
        focus: "Foco",
        focusVal: "Frontend",
        mode: "Modo",
        modeVal: "Remoto",
      },
    },
    profileSignal: {
      label: "Sinal do Perfil",
      coreStack: "Stack Principal",
      priorityWork: "Trabalhos em Destaque",
    },
    observatory: {
      eyebrow: "Observatório de Projetos",
      titleFirst: "Projetos",
      titleSecond: "Selecionados",
      description:
        "Uma seleção cuidadosa de trabalhos em frontend, full-stack, product UI e tecnologia criativa, construídos para demonstrar amplitude visual, visão de negócios e execução em nível de produção.",
      proofSignals: {
        premiumUi: "UI Premium",
        fullstack: "Fluxo Full-stack",
        creativeTech: "Tecnologia Criativa",
      },
      allFilter: "Todos",
      capabilityLabels: {
        "Live Product": "Em Produção",
        "Local Business": "Negócios Locais",
        "3D": "3D",
        WebGL: "WebGL",
        Motion: "Motion",
        "Product UI": "UI de Produto",
        Editorial: "Editorial",
        "Glass UI": "Liquid Glass",
        Forms: "Formulários",
        "Server Actions": "Server Actions",
        Compliance: "Compliance",
      },
      card: {
        strength: "Diferencial",
        role: "Papel",
        viewWork: "Ver projeto",
      },
      casePanel: {
        selectedCase: "Estudo de Caso",
        role: "Papel",
        strength: "Diferencial",
        stack: "Stack",
        caseNotes: "Notas do Projeto",
        challenge: "Desafio",
        design: "Design",
        technical: "Técnica",
        complexity: "Complexidade",
        complexityLabels: {
          ui: "UI",
          motion: "Motion",
          threeD: "3D",
          backend: "Backend",
        },
        viewSelectedWork: "Abrir projeto selecionado",
      },
    },
    about: {
      eyebrow: "Sobre / Stack",
      titleFirst: "Refino de interface,",
      titleSecond: "lógica de sistemas.",
      basedIn: "Localização",
    },
    contact: {
      eyebrow: "Contato",
      titleFirst: "Disponível para",
      titleSecond: "novos projetos.",
      description:
        "Projetos freelance, vagas frontend, landing pages de alto padrão, interfaces de produto e fluxos full-stack.",
      emailLabel: "E-mail",
      gmailCompose: "Escrever no Gmail",
      copyEmail: "Copiar e-mail",
      copied: "Copiado!",
    },
    footer: {
      builtWith: "Next.js · Tailwind CSS · Framer Motion · Metadados prontos para WebGL",
    },
  },
  es: {
    common: {
      worksCount: (count: number) => `${count} proyecto${count !== 1 ? "s" : ""} seleccionado${count !== 1 ? "s" : ""}`,
      contact: "Contacto",
      close: "Cerrar",
      language: "Idioma",
    },
    hero: {
      stats: {
        projects: "Proyectos",
        focus: "Enfoque",
        focusVal: "Frontend",
        mode: "Modalidad",
        modeVal: "Remoto",
      },
    },
    profileSignal: {
      label: "Perfil profesional",
      coreStack: "Stack principal",
      priorityWork: "Proyectos destacados",
    },
    observatory: {
      eyebrow: "Observatorio de proyectos",
      titleFirst: "Proyectos",
      titleSecond: "seleccionados",
      description:
        "Una selección cuidada de proyectos frontend, full-stack, interfaces de producto y tecnología creativa que demuestra versatilidad visual, criterio de negocio y ejecución preparada para producción.",
      proofSignals: {
        premiumUi: "UI de alto nivel",
        fullstack: "Flujos full-stack",
        creativeTech: "Tecnología creativa",
      },
      allFilter: "Todos",
      capabilityLabels: {
        "Live Product": "En Producción",
        "Local Business": "Negocios Locales",
        "3D": "3D",
        WebGL: "WebGL",
        Motion: "Animación",
        "Product UI": "UI de producto",
        Editorial: "Editorial",
        "Glass UI": "Liquid Glass",
        Forms: "Formularios",
        "Server Actions": "Server Actions",
        Compliance: "Cumplimiento",
      },
      card: {
        strength: "Diferencial",
        role: "Rol",
        viewWork: "Ver proyecto",
      },
      casePanel: {
        selectedCase: "Caso de estudio",
        role: "Rol",
        strength: "Diferencial",
        stack: "Stack",
        caseNotes: "Notas del proyecto",
        challenge: "Desafío",
        design: "Diseño",
        technical: "Implementación",
        complexity: "Complejidad",
        complexityLabels: {
          ui: "UI",
          motion: "Motion",
          threeD: "3D",
          backend: "Backend",
        },
        viewSelectedWork: "Abrir proyecto seleccionado",
      },
    },
    about: {
      eyebrow: "Perfil / Stack",
      titleFirst: "Precisión visual,",
      titleSecond: "lógica de sistemas.",
      basedIn: "Ubicación",
    },
    contact: {
      eyebrow: "Contacto",
      titleFirst: "Disponible para",
      titleSecond: "nuevos proyectos.",
      description:
        "Proyectos freelance, puestos frontend, landing pages de alto nivel, interfaces de producto y flujos full-stack.",
      emailLabel: "Correo",
      gmailCompose: "Escribir en Gmail",
      copyEmail: "Copiar correo",
      copied: "¡Copiado!",
    },
    footer: {
      builtWith: "Next.js · Tailwind CSS · Framer Motion · Metadatos preparados para WebGL",
    },
  },
};

export const LOCALIZED_PROFILES: Record<Locale, ProfileData> = {
  en: {
    name: "Gabriel Henrique A. S. Barbosa",
    shortName: "Gabriel Henrique",
    title: "Full-Stack Developer",
    location: "Aparecida de Goiânia, GO · Brazil",
    availability: ["Freelance", "Full-Stack & Frontend roles", "Remote"],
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
    bio: "I am a Full-Stack Developer and Information Systems student at UFG (Federal University of Goiás) building production web platforms, desktop systems, and automated data pipelines. Working across React, Next.js, TypeScript, Node.js, Python (FastAPI), and C#/.NET, I bridge complex business rules and fast, reliable interfaces.",
    about:
      "Beyond the 10 interactive landing pages above, my day-to-day work centers on internal enterprise systems in production: RBAC/JWT authenticated flows, real-time SignalR/XMPP messaging, PostgreSQL pipelines, and automated test suites (Vitest, Pytest, Playwright).",
    specialties: [
      "Internal enterprise platforms & dashboards (RBAC/JWT, SignalR)",
      "Responsive frontend architecture & WebGL/motion craft",
      "Windows desktop engineering (C# / .NET 10 + React WebView2)",
      "Backend APIs & automated data pipelines (FastAPI, PostgreSQL, Docker)",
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
    ],
    productionHeading: "Production Systems & Experience",
    productionSystems: [
      {
        name: "MetaHub",
        role: "Frontend Lead · Grupo Meta Contabilidade",
        period: "Dec 2025 – Present",
        badge: "Internal Platform · Production",
        impact: "150+ active users · 1,100+ companies · tripled process throughput (7/h to 23/h)",
        summary:
          "Sole frontend developer for an internal operations platform managing 1,700+ legalization and 200+ corporate workflows, integrated with a .NET REST API and real-time SignalR, drag-and-drop Kanban, ECharts/Recharts dashboards, JWT/RBAC, and 35 Vitest/Testing Library test files.",
        stack: ["Next.js 15", "TypeScript", "shadcn/ui", "SignalR", "RBAC/JWT", "Vitest"],
      },
      {
        name: "Nexo",
        role: "End-to-End Developer · Grupo Meta Contabilidade",
        period: "Oct 2026 – Present",
        badge: "Windows Desktop v1.1.2 · Production",
        impact: "100+ users across 20+ departments · cut internal response time from 5 min to 1 min",
        summary:
          "Built end-to-end internal Windows desktop messenger with React/TypeScript (WebView2), .NET 10 (XMPP/TLS), Velopack auto-updates, custom Openfire plugin, Spark history migration, certificate pinning, and 11 automated test suites.",
        stack: ["C# / .NET 10", "React", "TypeScript", "WebView2", "XMPP/TLS", "Velopack"],
      },
      {
        name: "LicitaGoias",
        role: "Full-Stack & Data Pipeline · Personal Product",
        period: "Jul 2026 – Present",
        badge: "Web Platform & Automated Pipeline",
        impact: "Automated PNCP public procurement ingestion · audited /admin observability · 19 Pytest suites",
        summary:
          "Web platform and automated pipeline collecting, normalizing, and classifying public procurement tenders (PNCP) in Goiás using FastAPI, SQLAlchemy, Alembic, PostgreSQL/Supabase, Playwright, Docker, and scheduled GitHub Actions.",
        stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Playwright", "Docker", "Pytest"],
      },
    ],
    education: {
      heading: "Education & Languages",
      institution: "Universidade Federal de Goiás (UFG)",
      degree: "B.Sc. in Information Systems",
      period: "Mar 2024 – Nov 2029 (Expected)",
      languages: "Portuguese (Native) / English (Advanced)",
    },
    links: [
      { label: "Email", href: `mailto:${CONTACT_EMAIL}`, kind: "email" },
      { label: "WhatsApp", href: CONTACT_WHATSAPP, kind: "whatsapp" },
      { label: "GitHub", href: "https://github.com/Gabriel-Programacoes", kind: "github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ghalvess/", kind: "linkedin" },
    ],
  },
  "pt-BR": {
    name: "Gabriel Henrique A. S. Barbosa",
    shortName: "Gabriel Henrique",
    title: "Desenvolvedor Full-Stack",
    location: "Aparecida de Goiânia, GO · Brasil",
    availability: ["Freelance", "Vagas Full-Stack & Frontend", "Remoto"],
    positioning:
      "Desenvolvedor Full-Stack com foco em plataformas empresariais internas, fluxos autenticados (JWT/RBAC), aplicações desktop Windows e automação de processos.",
    hero: {
      eyebrow: "Portfólio / Desenvolvedor Full-Stack",
      headline: "Gabriel Henrique",
      subheadline:
        "Desenvolvedor Full-Stack construindo plataformas empresariais, apps desktop Windows e automação de processos.",
      supporting:
        "React, Next.js, TypeScript, Node.js, Python (FastAPI), C#/.NET, PostgreSQL, Docker e WebGL.",
      primaryCta: "Ver projetos selecionados",
      secondaryCta: "Contato",
      tertiaryCta: "GitHub",
    },
    bio: "Sou Desenvolvedor Full-Stack e graduando em Sistemas de Informação pela UFG (Universidade Federal de Goiás), construindo plataformas web em produção, aplicações desktop e pipelines automatizados. Atuo com React, Next.js, TypeScript, Node.js, Python (FastAPI) e C#/.NET conectando regras de negócio complexas a interfaces rápidas e confiáveis.",
    about:
      "Além das 10 landing pages interativas acima, meu foco diário está em sistemas internos em produção: autenticação JWT/RBAC, comunicação em tempo real com SignalR e XMPP, pipelines PostgreSQL e suítes de testes automatizados (Vitest, Pytest, Playwright).",
    specialties: [
      "Plataformas empresariais internas e dashboards (RBAC/JWT, SignalR)",
      "Arquitetura frontend responsiva e experiências WebGL/motion",
      "Engenharia desktop Windows (C# / .NET 10 + React WebView2)",
      "APIs backend e pipelines automatizados (FastAPI, PostgreSQL, Docker)",
      "Automação operacional e testes automatizados (Vitest, Pytest, Playwright)",
    ],
    stack: [
      {
        label: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Radix UI", "Framer Motion", "Three.js"],
      },
      {
        label: "Backend & Dados",
        items: ["Node.js", "FastAPI", "C# / .NET", "PostgreSQL", "Supabase", "SQLAlchemy", "Prisma", "SignalR", "RBAC / JWT"],
      },
      {
        label: "Testes, DevOps & Automação",
        items: ["Python", "Vitest", "Pytest", "Playwright", "Docker", "GitHub Actions", "WebView2", "PowerShell"],
      },
    ],
    productionHeading: "Sistemas em Produção & Experiência",
    productionSystems: [
      {
        name: "MetaHub",
        role: "Frontend Exclusivo · Grupo Meta Contabilidade",
        period: "Dez. 2025 – Presente",
        badge: "Plataforma Interna · Produção",
        impact: "150+ usuários ativos · 1.100+ empresas · triplicou abertura de processos (7/h para 23/h)",
        summary:
          "Desenvolvimento e manutenção exclusiva do frontend da plataforma interna (1.700+ processos de legalização e 200+ societários), integrada à API REST .NET e tempo real via SignalR, Kanban drag-and-drop, dashboards ECharts/Recharts, JWT/RBAC e 35 arquivos de testes com Vitest.",
        stack: ["Next.js 15", "TypeScript", "shadcn/ui", "SignalR", "RBAC/JWT", "Vitest"],
      },
      {
        name: "Nexo",
        role: "Desenvolvedor Ponta a Ponta · Grupo Meta Contabilidade",
        period: "Out. 2026 – Presente",
        badge: "Desktop Windows v1.1.2 · Produção",
        impact: "100+ usuários em 20+ departamentos · reduziu atendimento interno de 5 min para 1 min",
        summary:
          "Cliente desktop interno de mensagens para Windows em produção com React/TypeScript (WebView2), .NET 10 (XMPP/TLS), Velopack, plugin Openfire, migração do Spark, certificate pinning e 11 suítes de testes automatizados.",
        stack: ["C# / .NET 10", "React", "TypeScript", "WebView2", "XMPP/TLS", "Velopack"],
      },
      {
        name: "LicitaGoias",
        role: "Full-Stack & Pipeline de Dados · Projeto Autoral",
        period: "Jul. 2026 – Presente",
        badge: "Plataforma Web & Pipeline",
        impact: "Coleta e classificação automática PNCP · painel /admin auditado · 19 arquivos Pytest",
        summary:
          "Plataforma web e pipeline automatizado para coletar, normalizar e classificar licitações públicas (PNCP) em Goiás com FastAPI, SQLAlchemy, Alembic, PostgreSQL/Supabase, Playwright, Docker e sincronização via GitHub Actions.",
        stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Playwright", "Docker", "Pytest"],
      },
    ],
    education: {
      heading: "Formação & Idiomas",
      institution: "Universidade Federal de Goiás (UFG)",
      degree: "Bacharelado em Sistemas de Informação",
      period: "Mar. 2024 – Nov. 2029 (Previsão)",
      languages: "Português (Nativo) / Inglês (Avançado)",
    },
    links: [
      { label: "E-mail", href: `mailto:${CONTACT_EMAIL}`, kind: "email" },
      { label: "WhatsApp", href: CONTACT_WHATSAPP, kind: "whatsapp" },
      { label: "GitHub", href: "https://github.com/Gabriel-Programacoes", kind: "github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ghalvess/", kind: "linkedin" },
    ],
  },
  es: {
    name: "Gabriel Henrique A. S. Barbosa",
    shortName: "Gabriel Henrique",
    title: "Desarrollador Full-Stack",
    location: "Aparecida de Goiânia, GO · Brasil",
    availability: ["Freelance", "Puestos Full-Stack & Frontend", "Remoto"],
    positioning:
      "Desarrollador Full-Stack enfocado en plataformas empresariales internas, flujos autenticados (JWT/RBAC), aplicaciones desktop Windows y automatización de procesos.",
    hero: {
      eyebrow: "Portafolio / Desarrollador Full-Stack",
      headline: "Gabriel Henrique",
      subheadline:
        "Desarrollador Full-Stack creando plataformas empresariales, apps desktop Windows y automatización de procesos.",
      supporting:
        "React, Next.js, TypeScript, Node.js, Python (FastAPI), C#/.NET, PostgreSQL, Docker y WebGL.",
      primaryCta: "Ver proyectos seleccionados",
      secondaryCta: "Contacto",
      tertiaryCta: "GitHub",
    },
    bio: "Soy Desarrollador Full-Stack y estudiante de Sistemas de Información en la UFG (Universidad Federal de Goiás), construyendo plataformas web en producción, sistemas desktop y pipelines automatizados con React, Next.js, TypeScript, Node.js, Python (FastAPI) y C#/.NET.",
    about:
      "Más allá de las 10 landing pages interactivas, mi trabajo diario se centra en sistemas internos en producción: autenticación JWT/RBAC, tiempo real con SignalR y XMPP, pipelines PostgreSQL y suites de pruebas automatizadas (Vitest, Pytest, Playwright).",
    specialties: [
      "Plataformas empresariales internas y dashboards (RBAC/JWT, SignalR)",
      "Arquitectura frontend responsiva y experiencias WebGL/motion",
      "Ingeniería desktop Windows (C# / .NET 10 + React WebView2)",
      "APIs backend y pipelines de datos (FastAPI, PostgreSQL, Docker)",
      "Automatización de procesos y pruebas automatizadas (Vitest, Pytest, Playwright)",
    ],
    stack: [
      {
        label: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Radix UI", "Framer Motion", "Three.js"],
      },
      {
        label: "Backend y Datos",
        items: ["Node.js", "FastAPI", "C# / .NET", "PostgreSQL", "Supabase", "SQLAlchemy", "Prisma", "SignalR", "RBAC / JWT"],
      },
      {
        label: "Pruebas, DevOps y Automatización",
        items: ["Python", "Vitest", "Pytest", "Playwright", "Docker", "GitHub Actions", "WebView2", "PowerShell"],
      },
    ],
    productionHeading: "Sistemas en Producción y Experiencia",
    productionSystems: [
      {
        name: "MetaHub",
        role: "Frontend Exclusivo · Grupo Meta Contabilidade",
        period: "Dic. 2025 – Presente",
        badge: "Plataforma Interna · Producción",
        impact: "150+ usuarios activos · 1.100+ empresas · triplicó la apertura de procesos (7/h a 23/h)",
        summary:
          "Desarrollo y mantenimiento exclusivo del frontend interno (1.700+ procesos de legalización y 200+ societarios), integrado a API REST .NET y tiempo real con SignalR, Kanban drag-and-drop, dashboards ECharts/Recharts, JWT/RBAC y 35 archivos Vitest.",
        stack: ["Next.js 15", "TypeScript", "shadcn/ui", "SignalR", "RBAC/JWT", "Vitest"],
      },
      {
        name: "Nexo",
        role: "Desarrollador End-to-End · Grupo Meta Contabilidade",
        period: "Oct. 2026 – Presente",
        badge: "Desktop Windows v1.1.2 · Producción",
        impact: "100+ usuarios en 20+ departamentos · redujo atención interna de 5 min a 1 min",
        summary:
          "Cliente desktop interno de mensajería para Windows en producción con React/TypeScript (WebView2), .NET 10 (XMPP/TLS), Velopack, plugin Openfire, migración de Spark, certificate pinning y 11 suites de pruebas.",
        stack: ["C# / .NET 10", "React", "TypeScript", "WebView2", "XMPP/TLS", "Velopack"],
      },
      {
        name: "LicitaGoias",
        role: "Full-Stack y Pipeline de Datos · Proyecto Propio",
        period: "Jul. 2026 – Presente",
        badge: "Plataforma Web y Pipeline",
        impact: "Recolección y clasificación automática PNCP · panel /admin auditado · 19 suites Pytest",
        summary:
          "Plataforma web y pipeline automatizado para recolectar, normalizar y clasificar licitaciones públicas (PNCP) en Goiás con FastAPI, SQLAlchemy, Alembic, PostgreSQL/Supabase, Playwright, Docker y GitHub Actions.",
        stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Playwright", "Docker", "Pytest"],
      },
    ],
    education: {
      heading: "Formación e Idiomas",
      institution: "Universidade Federal de Goiás (UFG)",
      degree: "Grado en Sistemas de Información",
      period: "Mar. 2024 – Nov. 2029 (Previsto)",
      languages: "Portugués (Nativo) / Inglés (Avanzado)",
    },
    links: [
      { label: "Correo", href: `mailto:${CONTACT_EMAIL}`, kind: "email" },
      { label: "WhatsApp", href: CONTACT_WHATSAPP, kind: "whatsapp" },
      { label: "GitHub", href: "https://github.com/Gabriel-Programacoes", kind: "github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ghalvess/", kind: "linkedin" },
    ],
  },
};

export const LOCALIZED_PROJECTS: Record<Locale, ProjectData[]> = {
  en: [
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
      proof:
        "Complete multi-page SaaS funnel with responsive product modules, pricing, social proof, FAQ, and contact flow.",
      strength: "Conversion-focused SaaS system",
      outcome:
        "Shows Gabriel can structure, design, and implement a complete commercial landing page with strong performance fundamentals.",
      caseStudy: {
        challenge: "Fit a broad B2B product story into a clear, credible, and conversion-oriented journey.",
        design: "Combined an editorial grid with lime system signals and restrained Aceternity-inspired light effects.",
        technical:
          "Built as server-rendered Next.js routes with isolated client interactions, responsive CSS, metadata, and WhatsApp integration.",
        proves:
          "End-to-end landing page execution across brand, product narrative, responsive UI, SEO, and lead conversion.",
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
      role: "Art direction, bespoke visual assets, interactive frontend engineering",
      proof: "Complete maximalist drop experience with bespoke studio jewelry assets, chrome typography, and mobile-first ergonomics.",
      strength: "Maximalist bedazzled art direction & scroll choreography",
      outcome:
        "Proves visual range beyond minimalist SaaS by commanding bold Gen-Z maximalism, chrome specular styling, and interactive product theming.",
      caseStudy: {
        challenge:
          "Translate hyper-specular bedazzled maximalism into a sharp, legible, 60fps commercial drop page without visual clutter.",
        design:
          "Paired pitch-black void surfaces with bubblegum neon pink, liquid chrome typography, 4-point starburst flares, and bespoke jewelry photography.",
        technical:
          "Built with Next.js, Framer Motion scroll transforms, dynamic CSS custom-property theming, and responsive grids.",
        proves:
          "Versatile art direction and high-energy interactive commerce execution across desktop and mobile.",
      },
      complexity: { ui: 5, motion: 5, threeD: 2, backend: 0 },
    },
    {
      slug: "/OddBerry",
      category: "Whimsical / Craft Beverage",
      name: "OddBerry",
      description:
        "Indie botanical craft sodas with pixel-over-35mm vintage collage, stop-motion 6fps stickers, interactive googly-eyed mascot, flavor mixer, and 6-pack box builder.",
      accent: "#d12040",
      accentDim: "rgba(209,32,64,0.10)",
      accentBorder: "rgba(209,32,64,0.34)",
      accentGlow: "rgba(242,183,5,0.28)",
      tag: "WHIMSICAL",
      dot: "#d12040",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Stop-Motion CSS", "SVG Physics", "Nano Banana Assets"],
      capabilities: ["Editorial", "Motion", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Bring tactile handmade weird-good charm to an indie craft beverage storefront with zero generic sans-serif templates.",
      interaction:
        "Cursor-tracking googly-eyed strawberry mascot, flipbook stop-motion 3-flavor mixer, and interactive 6-bottle crate builder.",
      role: "Art direction, bespoke 35mm visual generation, stop-motion frontend engineering",
      proof: "Complete whimsical brand storefront pairing Silkscreen pixel type with Cormorant Garamond serif and zero sans-serif.",
      strength: "Handmade whimsical art direction & stop-motion interaction",
      outcome:
        "Demonstrates playful editorial range far beyond corporate dark mode, combining nostalgic 35mm photography with tactile UI.",
      caseStudy: {
        challenge:
          "Capture artisanal weird-good whimsy without sacrificing clarity, conversion flow, or mobile polish.",
        design:
          "Paired warm cream craft paper with raspberry crimson, gouache cobalt, mustard tape, Silkscreen pixel headlines, and Cormorant Garamond serif.",
        technical:
          "Engineered with Next.js, quantized pointer-tracking googly eyes, CSS steps() stop-motion animations, and live 6-pack box state.",
        proves:
          "Ability to craft memorable, personality-rich consumer brand experiences from scratch.",
      },
      complexity: { ui: 5, motion: 5, threeD: 0, backend: 0 },
    },
    {
      slug: "/TemFeira",
      externalUrl: "https://temfeira.app.br",
      category: "Live Civic PWA · WebGL Map",
      name: "Tem Feira?",
      description:
        "Production mobile-first PWA indexing 108+ street markets in Goiânia & Aparecida with live open-now proximity filtering, MapLibre GL vector tiles, Cloudflare Workers + D1 feedback API, and local SEO.",
      accent: "#22C55E",
      accentDim: "rgba(34,197,94,0.12)",
      accentBorder: "rgba(34,197,94,0.40)",
      accentGlow: "rgba(34,197,94,0.32)",
      tag: "LIVE PRODUCT",
      dot: "#22C55E",
      extras: [{ label: "Market Directory", href: "https://temfeira.app.br/feiras/" }],
      technologies: ["React 19", "Vite 6", "MapLibre GL", "Cloudflare Workers", "Cloudflare D1", "Tailwind CSS v4", "PWA"],
      capabilities: ["Live Product", "Product UI", "WebGL", "Motion", "Forms"],
      preview: "glass",
      objective:
        "Answer 'which street market is open near me right now?' in seconds with zero login friction and offline-resilient PWA performance.",
      interaction:
        "Interactive WebGL vector map with real-time open status pins, fuzzy search, day/shift filters, gestural mobile bottom sheet, Google Maps/Waze routing, and community submission forms.",
      role: "Product conception, full-stack engineering, MapLibre WebGL integration, branding & SEO",
      proof: "Live public PWA on custom domain serving 108+ geocoded markets with automated sitemap/JSON-LD generation and Cloudflare D1 triage.",
      strength: "Real-world shipped civic product with WebGL maps & edge backend",
      outcome:
        "Demonstrates end-to-end product ownership from geolocation data modeling and custom branding to edge deployment and local SEO.",
      caseStudy: {
        challenge:
          "Make fragmented municipal street-market schedules immediately searchable by real-time open status and user proximity on mobile.",
        design:
          "Crafted a friendly striped market-awning identity with high-contrast open-now badges, crisp vector map styling, and thumb-friendly Vaul drawers.",
        technical:
          "Built with React 19 + MapLibre GL over OpenFreeMap vector tiles, uFuzzy search, Cloudflare Workers + D1 SQLite API, and build-time SEO generation.",
        proves:
          "Ability to ship fast, useful, real-world web apps with spatial UI, edge persistence, and strong product polish.",
      },
      complexity: { ui: 5, motion: 4, threeD: 2, backend: 5 },
    },
    {
      slug: "/Desempata",
      externalUrl: "https://desempata.vercel.app",
      category: "Live Real-Time Web App · SSE",
      name: "Desempata",
      description:
        "Production shareable group decision-maker without sign-up: direct voting, random draw, and round-by-round elimination ('Modo Desempata') synced live via Server-Sent Events and PostgreSQL.",
      accent: "#14B8A6",
      accentDim: "rgba(20,184,166,0.12)",
      accentBorder: "rgba(20,184,166,0.40)",
      accentGlow: "rgba(20,184,166,0.32)",
      tag: "LIVE PRODUCT",
      dot: "#14B8A6",
      extras: [],
      technologies: ["React", "TypeScript Monorepo", "Node.js", "Prisma", "Supabase PostgreSQL", "SSE Real-Time", "Vitest"],
      capabilities: ["Live Product", "Product UI", "Forms", "Editorial"],
      preview: "blueprint",
      objective:
        "Help small groups settle everyday choices in seconds via a shareable link—eliminating endless chat polls without requiring accounts.",
      interaction:
        "Zero-login poll creation with category templates, private host control vault, anonymous duplicate-safe voting, live SSE tally updates, and multi-round elimination.",
      role: "Full-stack architecture, TypeScript monorepo design, real-time SSE backend, UI/UX",
      proof: "Live production app deployed across Vercel, Render, and Supabase PostgreSQL with automated Vitest verification.",
      strength: "Full-stack real-time product architecture & clean editorial UI",
      outcome:
        "Proves end-to-end engineering across shared validation packages, real-time state synchronization, and approachable consumer UX.",
      caseStudy: {
        challenge:
          "Deliver real-time multi-round group voting with duplicate-vote protection and host recovery while keeping the flow completely account-free.",
        design:
          "Paired warm editorial serif headlines with crisp live voting cards, clear round-elimination feedback, and bilingual PT/EN support.",
        technical:
          "Structured as a TypeScript workspace monorepo (@desempata/web, api, shared, validation) backed by Prisma + PostgreSQL and SSE push updates.",
        proves:
          "Production full-stack rigor: monorepo discipline, real-time streams, database modeling, and thoughtful consumer product UX.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 5 },
    },
    {
      slug: "/Brasa62",
      category: "Local Business · Smash Burger & Delivery",
      name: "Brasa 62",
      description:
        "Zero-commission smash burger digital menu with live thermal kraft receipt, inline burger customizer (sizes, extras & notes), table QR code, and formatted WhatsApp order handoff.",
      accent: "#E59E1F",
      accentDim: "rgba(229,158,31,0.12)",
      accentBorder: "rgba(229,158,31,0.40)",
      accentGlow: "rgba(229,158,31,0.32)",
      tag: "LOCAL BUSINESS",
      dot: "#E59E1F",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "WhatsApp Order Flow", "Thermal Receipt UI", "Nano Banana Assets"],
      capabilities: ["Local Business", "Product UI", "Forms", "Editorial"],
      preview: "atelier",
      objective:
        "Eliminate 27% delivery-app commissions by turning a local burger joint's bio link into a fast, mobile-first order counter ending in a ready-to-send WhatsApp ticket.",
      interaction:
        "Live open-now status beacon, category menu, tactile burger size/extra customizer updating prices in place, animated thermal kraft receipt, table QR modal, and live WhatsApp message preview.",
      role: "Art direction, conversion UX, bespoke food photography direction, frontend engineering",
      proof: "Complete local delivery funnel engineered for 9:16 mobile speed with zero login friction and instant WhatsApp formatting.",
      strength: "Direct-to-WhatsApp commerce & thermal receipt craft",
      outcome:
        "Demonstrates how high-craft editorial frontend directly solves local merchant revenue leaks with zero third-party fees.",
      caseStudy: {
        challenge:
          "Build a local burger ordering experience fast enough for mobile Impulse orders while standing apart from generic delivery templates.",
        design:
          "Paired cast-iron charcoal surfaces with warm kraft thermal receipt paper, sawtooth edges, Fraunces optical serif, and JetBrains Mono tabular pricing.",
        technical:
          "Implemented reactive cart state, live variant/extra price calculation, delivery vs pickup switching, table QR SVG, and URL-encoded WhatsApp order synthesis.",
        proves:
          "Commercial frontend execution tailored for real local businesses and instant mobile conversion.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/AtelierVeranda",
      category: "Local Business · Beauty & Nail Studio",
      name: "Atelier Veranda",
      description:
        "Sunlit editorial beauty studio lookbook for gel nails, lashes, and brows in Veranda Blue, Lychee, Melon, and Cupid Pink—with category gallery, combo packages, 1-click first-visit coupon, friend referral, and WhatsApp pocket booking.",
      accent: "#6BB1AD",
      accentDim: "rgba(107,177,173,0.14)",
      accentBorder: "rgba(107,177,173,0.42)",
      accentGlow: "rgba(230,116,142,0.30)",
      tag: "LOCAL BUSINESS",
      dot: "#E6748E",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "WhatsApp Booking", "Editorial Lookbook", "Nano Banana Assets"],
      capabilities: ["Local Business", "Editorial", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Turn an independent beauty studio's Instagram bio link into a high-conversion editorial lookbook that books appointments directly on WhatsApp.",
      interaction:
        "Asymmetric sunlit lookbook triptych, filterable work gallery with 1-tap service selection, combo packages, 1-click 15% first-visit coupon, friend referral WhatsApp invite, and pocket booking drawer.",
      role: "Art direction, custom palette harmonization, editorial beauty photography direction, frontend engineering",
      proof: "Complete mobile-first beauty booking experience in Veranda Blue, Lychee, Melon, and Cupid Pink with instant WhatsApp scheduling.",
      strength: "Editorial beauty lookbook & effortless WhatsApp booking",
      outcome:
        "Proves soft high-fashion feminine art direction paired with practical local-business conversion mechanics.",
      caseStudy: {
        challenge:
          "Elevate a local nail & lash studio bio link beyond generic link trees while keeping booking effortless on mobile.",
        design:
          "Harmonized the exact Veranda Blue, Sky Cloud, Lychee, Melon, and Cupid Pink palette with Bodoni Moda serif and oversized tabular-nums pricing.",
        technical:
          "Built filterable gallery state, live coupon discount calculation, friend-referral WhatsApp link synthesis, and scroll-locked pocket booking sheet.",
        proves:
          "Wide aesthetic range—from dark smash grills to sunlit editorial beauty—with real commercial conversion polish.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/OficinaFreijo",
      category: "Local Business · Custom Woodworking",
      name: "Oficina Freijó",
      description:
        "Mobile-first custom woodworking & cabinetry quote workbench: live linear-meter caliper slider, 4 tactile MDF swatches, parametric elevation blueprint SVG, executed projects, and formatted WhatsApp quote handoff.",
      accent: "#C69B6D",
      accentDim: "rgba(198,155,109,0.14)",
      accentBorder: "rgba(198,155,109,0.42)",
      accentGlow: "rgba(140,88,53,0.32)",
      tag: "LOCAL BUSINESS",
      dot: "#C69B6D",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Quote Calculator", "Parametric SVG Blueprint", "WhatsApp Lead Flow"],
      capabilities: ["Local Business", "Product UI", "Forms", "Editorial"],
      preview: "blueprint",
      objective:
        "Qualify high-ticket local woodworking leads before the first WhatsApp message by letting clients simulate room, linear meters, MDF finish, and hardware tier in seconds.",
      interaction:
        "3-step architectural workbench, live parametric elevation SVG morphing with room/meters/MDF, 1-tap 'Simular parecido' on executed projects, 4-step process, and accessible FAQ.",
      role: "Art direction, CRO architecture, interactive quote engine, frontend engineering",
      proof: "Complete mobile-first local quote simulator delivering structured WhatsApp leads with room, dimensions, MDF finish, and budget range.",
      strength: "High-ticket local quote simulator & parametric elevation craft",
      outcome:
        "Shows versatility beyond scheduling/delivery by turning complex custom-service quoting into a fast, trust-building self-service flow.",
      caseStudy: {
        challenge:
          "Eliminate vague 'how much for a kitchen?' DMs by giving clients a transparent instant estimate range without demanding a login or form wall.",
        design:
          "Paired mineral linen (#F4EFE6), deep walnut (#241E1A), Freijó wood accents, and rotated vertical blueprint dimension rails with Instrument Serif + Space Mono.",
        technical:
          "Built live parametric SVG cabinetry elevation responding to room type, meter count, and MDF color, paired with real-time range estimation and WhatsApp handoff.",
        proves:
          "Practical CRO engineering for high-ticket local service providers.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/Navalha62",
      category: "Local Business · Street Barbershop",
      name: "Navalha 62",
      description:
        "Mobile-first neighborhood barbershop (R$15–55) with 3-tap first-fold booking (service + barber + day/time -> live chair ticket -> WhatsApp), monthly club savings simulator, barber roster, stylized map, and FAQ.",
      accent: "#1446C8",
      accentDim: "rgba(20,70,200,0.12)",
      accentBorder: "rgba(20,70,200,0.40)",
      accentGlow: "rgba(201,36,46,0.28)",
      tag: "LOCAL BUSINESS",
      dot: "#1446C8",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "24h WhatsApp Booking", "Club Simulator", "Mechanical UI"],
      capabilities: ["Local Business", "Product UI", "Forms"],
      preview: "blueprint",
      objective:
        "Let neighborhood barbershop clients book at 11 PM in 20 seconds without waiting for manual DM replies—pairing accessible pricing with a high-conversion monthly club simulator.",
      interaction:
        "Animated barber-pole stripe, stepped mechanical 3-tap booking (service, barber, slot), live chair ticket with WhatsApp handoff, monthly cut-frequency savings calculator, and street map.",
      role: "Art direction, CRO architecture, mobile-first booking UX, frontend engineering",
      proof: "Bright subway-tile street barbershop experience contrasting directly with luxury dark Valmont—built for real local volume.",
      strength: "3-tap 24h WhatsApp booking & neighborhood club simulator",
      outcome:
        "Shows commercial versatility by serving accessible everyday neighborhood businesses with zero friction.",
      caseStudy: {
        challenge:
          "Eliminate back-and-forth WhatsApp scheduling for high-volume local barbershops without forcing clients to download an app.",
        design:
          "Paired bright ceramic subway tiles (#F7F6F2), electric cobalt (#1446C8), barber-pole red (#C9242E), and Archivo Black display with mechanical stepped click feedback.",
        technical:
          "Built reactive 3-step booking state, live WhatsApp ticket formatting, monthly club savings calculation, and accessible native FAQ.",
        proves:
          "Fast, joyful local-business UX designed specifically for 9:16 mobile speed.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/ClinicaAlvorada",
      category: "Local Business · Aesthetic Dentistry",
      name: "Clínica Alvorada",
      description:
        "Sunlit clinical porcelain dental showcase with interactive clip-path Before/After smile slider, plain-language 'Who it's for' treatment plates, CRO-GO credentials, pain/price/insurance FAQ, and WhatsApp evaluation booking.",
      accent: "#183A37",
      accentDim: "rgba(24,58,55,0.12)",
      accentBorder: "rgba(24,58,55,0.38)",
      accentGlow: "rgba(143,81,43,0.28)",
      tag: "LOCAL BUSINESS",
      dot: "#8F512B",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Clip-Path Before/After", "CRO Authority UX", "WhatsApp Evaluation"],
      capabilities: ["Local Business", "Editorial", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Win high-ticket dental clinic trust when patients Google the clinic before booking—combining clinical authority (CRO-GO), interactive Before/After proof, and frictionless WhatsApp scheduling.",
      interaction:
        "Pointer-captured clip-path Before/After smile reveal slider across 3 cases, 'Para quem é' treatment cards pre-filling the evaluation desk, CRO specialist profiles, Setor Marista map, and objections FAQ.",
      role: "Art direction, clinical CRO architecture, bespoke Nano Banana photography direction, frontend engineering",
      proof: "High-authority sunlit dental clinic page replacing sterile health-plan templates with editorial calm and direct WhatsApp conversion.",
      strength: "Clinical authority UX & clip-path Before/After reveal",
      outcome:
        "Completes the 5-niche local-business showcase by proving high-ticket healthcare trust and conversion design.",
      caseStudy: {
        challenge:
          "Build immediate clinical credibility and reduce dental anxiety without looking like a cold hospital or generic marketing template.",
        design:
          "Paired porcelain white (#F5F7F6), deep clinical sage (#183A37), surgical ice (#D7E6E4), and warm copper (#8F512B) with Newsreader serif and pure clip-path transitions.",
        technical:
          "Implemented touch/pointer Before/After clip-path slider, accessible FAQ addressing pain/pricing/insurance, and structured WhatsApp evaluation handoff.",
        proves:
          "Versatile high-ticket local-business craft for clinics and healthcare specialists.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/AeroWave",
      category: "Y2K / Frutiger Aero OS",
      name: "AeroWave 2000",
      description:
        "An interactive 2002 Frutiger Aero desktop OS with draggable translucent Aqua windows, a live Web Audio API Chrome Media Player, 3 translucent Discman shell finishes, and CRT glitch mode.",
      accent: "#0078ff",
      accentDim: "rgba(0,120,255,0.10)",
      accentBorder: "rgba(76,214,255,0.40)",
      accentGlow: "rgba(76,214,255,0.32)",
      tag: "Y2K AERO",
      dot: "#4cd6ff",
      extras: [],
      technologies: ["Next.js", "Web Audio API", "Tailwind CSS", "Draggable OS UI", "Nano Banana Assets"],
      capabilities: ["Motion", "Product UI", "Editorial", "Forms"],
      preview: "glass",
      objective:
        "Break completely free from standard scrolling landing pages by turning a 2002 hardware launch into a living Frutiger Aero desktop.",
      interaction:
        "Draggable glossy Aqua windows, working 3-track Web Audio synthesizer with live LCD equalizer and spinning CD, shell switcher, and CRT glitch toggle.",
      role: "Creative frontend engineering, procedural Web Audio synthesis, Y2K art direction",
      proof: "Full interactive Y2K OS desktop with curved liquid-chrome hardware UI and bespoke 2002 studio photography.",
      strength: "Out-of-the-box OS interaction & glossy Frutiger Aero craft",
      outcome:
        "Proves radical visual versatility across organic glossy curves, live browser audio synthesis, and playful desktop ergonomics.",
      caseStudy: {
        challenge:
          "Build a completely non-traditional Y2K hardware showcase that stays intuitive on both desktop and mobile.",
        design:
          "Paired sunlit Frutiger Aero cyan skies with curved translucent Aqua glass windows, liquid-chrome player bevels, and Orbitron typography.",
        technical:
          "Implemented zero-asset Web Audio API synthesis, pointer-based window dragging with z-index stacking, and responsive handheld mobile tabs.",
        proves:
          "Ability to invent bespoke web interaction paradigms far beyond conventional marketing layouts.",
      },
      complexity: { ui: 5, motion: 5, threeD: 1, backend: 0 },
    },
    {
      slug: "/NoctisAtelier",
      category: "Dark Gothic / Haute Parfumerie",
      name: "NoctisAtelier",
      description:
        "Gothic haute-parfumerie house framed in pointed cathedral lancet arches, UnifrakturMaguntia blackletter, a cursor chiaroscuro lantern revealing hidden silver filigree, and clip-path-only olfactory rituals.",
      accent: "#a30f24",
      accentDim: "rgba(163,15,36,0.12)",
      accentBorder: "rgba(230,226,232,0.28)",
      accentGlow: "rgba(163,15,36,0.34)",
      tag: "DARK GOTHIC",
      dot: "#a30f24",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "CSS Clip-Path Masks", "Chiaroscuro Lantern", "Nano Banana Assets"],
      capabilities: ["Editorial", "Motion", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Deliver an atmospheric gothic luxury brand world built on cathedral silhouettes, chrome thorns, crimson velvet, and zero brutalist boxes.",
      interaction:
        "Real-time chiaroscuro cursor lantern illuminating hidden silver filigree, pointed-arch clip-path elixir transitions, interactive olfactory pyramid, and crimson wax seal.",
      role: "Art direction, chiaroscuro visual generation, atmospheric frontend engineering",
      proof: "Complete dark gothic perfumery grimoire with UnifrakturMaguntia blackletter, EB Garamond poetry, and clip-path-only aperture transitions.",
      strength: "Atmospheric dark gothic luxury & mask-driven choreography",
      outcome:
        "Completes a radical 4-style portfolio spectrum proving total command over gothic typography, chiaroscuro lighting, and custom CSS mask transitions.",
      caseStudy: {
        challenge:
          "Build a deeply dramatic dark gothic aesthetic that stays razor-legible (WCAG AAA) without falling into generic dark SaaS cliches.",
        design:
          "Paired obsidian velvet with antique silver parchment, blood crimson accents, pointed cathedral arches, and bespoke chiaroscuro photography.",
        technical:
          "Engineered with Next.js, zero-rerender rAF lantern CSS variables, clip-path-only arch/iris transitions, and responsive gothic typography.",
        proves:
          "High-craft luxury storytelling and complete visual range across radically different aesthetic worlds.",
      },
      complexity: { ui: 5, motion: 5, threeD: 0, backend: 0 },
    },
  ],
  "pt-BR": [
    {
      slug: "/Nexa",
      category: "SaaS B2B / Operações",
      name: "Nexa",
      description:
        "Plataforma SaaS orientada à conversão com efeitos luminosos estilo Aceternity, narrativa de produto, preços, FAQ e fluxo de leads via WhatsApp.",
      accent: "#c7ff48",
      accentDim: "rgba(199,255,72,0.07)",
      accentBorder: "rgba(199,255,72,0.24)",
      accentGlow: "rgba(199,255,72,0.20)",
      tag: "SAAS",
      dot: "#c7ff48",
      extras: [{ label: "Fluxo de contato", href: "/Nexa/contato" }],
      technologies: ["Next.js", "Tailwind CSS", "Aceternity UI", "WhatsApp"],
      capabilities: ["Motion", "Forms", "Product UI"],
      preview: "compliance",
      objective:
        "Entregar uma jornada completa de conversão B2B, do posicionamento do produto ao contato qualificado pelo WhatsApp.",
      interaction:
        "Superfícies spotlight, cartões luminosos, marquee de logos, FAQ em acordeão, navegação responsiva e transição pré-preenchida para o WhatsApp.",
      role: "Desenvolvimento frontend, direção de arte SaaS e arquitetura de conversão",
      proof:
        "Funil SaaS multipágina completo com módulos responsivos de produto, tabela de preços, prova social, FAQ e fluxo de contato.",
      strength: "Sistema SaaS orientado à conversão",
      outcome:
        "Demonstra que Gabriel consegue estruturar, desenhar e implementar uma landing page comercial completa com sólidos fundamentos de performance.",
      caseStudy: {
        challenge: "Estruturar uma narrativa ampla de produto B2B em uma jornada clara, confiável e orientada à conversão.",
        design: "Combinou um grid editorial com destaques em tom lima e efeitos de iluminação contidos inspirados na Aceternity.",
        technical:
          "Construído em rotas Next.js renderizadas no servidor com interações isoladas no cliente, CSS responsivo, metadados e integração com WhatsApp.",
        proves:
          "Execução ponta a ponta de landing pages abrangendo marca, narrativa de produto, UI responsiva, SEO e conversão de leads.",
      },
      complexity: { ui: 5, motion: 3, threeD: 0, backend: 1 },
    },
    {
      slug: "/SculptedSilence",
      category: "Moda / Editorial",
      name: "Sculpted Silence",
      description:
        "Estética de atelier digital com luxo silencioso, assimetria arquitetônica e linguagem de motion editorial desacelerada.",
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
        "Apresentar composição refinada, motion contido e direção de arte padrão alta-costura em formato de landing page.",
      interaction:
        "Revelações lentas, seções guiadas por fotografia, estados de hover sutis e ritmo cinematográfico editorial.",
      role: "Desenvolvimento frontend, direção visual e composição responsiva",
      proof: "Interface editorial de alto nível com animação refinada e narrativa guiada por imagens.",
      strength: "Composição de UI padrão luxo",
      outcome:
        "Demonstra que Gabriel sabe criar experiências de marca sofisticadas com espaçamento milimétrico, ritmo e hierarquia visual impecável.",
      caseStudy: {
        challenge:
          "Traduzir uma atmosfera editorial de moda em uma landing page que transmita exclusividade, calma e intencionalidade.",
        design:
          "Utilizou assimetria, contraste sóbrio, transições pausadas e ritmo editorial espaçoso para preservar a elegância.",
        technical:
          "Desenvolvido com Next.js, Tailwind CSS, estilização isolada de rota, seções responsivas e composição sensível ao motion.",
        proves:
          "Forte discernimento estético, direção de arte e execução frontend em padrão de produção para marcas premium.",
      },
      complexity: { ui: 5, motion: 3, threeD: 0, backend: 0 },
    },
    {
      slug: "/SpectralCore",
      category: "Interativo / 3D",
      name: "Spectral Core",
      description:
        "Landing page em WebGL com núcleo neon reativo, controles de inspeção orbital, iluminação cinematográfica e pós-processamento com bloom.",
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
        "Comprovar capacidade técnica em WebGL imersivo com materiais reativos, controles de câmera e renderização cinematográfica.",
      interaction:
        "Hover altera o material, clique sobrecarrega a camada externa, OrbitControls permite inspecionar em 360° e bloom finaliza a cena.",
      role: "Engenharia frontend criativa, design de cena WebGL e lógica de interação",
      proof: "Cena interativa com Three.js, controles de câmera, estados dinâmicos de materiais e pós-processamento.",
      strength: "Tecnologia criativa e interação 3D",
      outcome:
        "Evidencia que Gabriel vai além de interfaces convencionais, criando experiências imersivas no navegador com ferramental profissional.",
      caseStudy: {
        challenge:
          "Criar um projeto que evidencie amplitude técnica através de WebGL interativo sem sacrificar a clareza de uma landing page.",
        design:
          "Centralizou a composição em torno de um núcleo neon com luz cinematográfica, inspeção orbital e atmosfera de alto contraste.",
        technical:
          "Implementado com React Three Fiber, Drei, shaders e materiais Three.js, OrbitControls e efeito de pós-processamento bloom.",
        proves:
          "Domínio de renderização 3D, design de interação, timing de animação e stacks avançadas de frontend.",
      },
      complexity: { ui: 3, motion: 4, threeD: 5, backend: 0 },
    },
    {
      slug: "/DraftedObsidian",
      category: "Engenharia / Portfólio",
      name: "Drafted Obsidian",
      description:
        "Portfólio espacial brutalista com malha de coordenadas reativa, módulos em formato de ficha técnica e narrativa de sistema padrão terminal.",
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
        "Apresentar trabalho de engenharia como um sistema de precisão, com estrutura técnica minuciosa e ritmo brutalista.",
      interaction:
        "Grade de coordenadas reativa ao cursor, painéis de sistema ativos, módulos densos e estados de varredura em alto contraste.",
      role: "Desenvolvimento frontend, direção de UI técnica e sistema de motion",
      proof: "Portfólio técnico denso com malha dinâmica de coordenadas e módulos de conteúdo no estilo de sistemas.",
      strength: "Narrativa técnica e sistemas de interface",
      outcome:
        "Posiciona Gabriel como desenvolvedor capaz de comunicar trabalhos técnicos complexos com solidez, ritmo e maturidade.",
      caseStudy: {
        challenge:
          "Tornar o trabalho de engenharia palpável e memorável sem recorrer a layouts genéricos de portfólio.",
        design:
          "Empregou contraste brutalista, seções de ficha técnica, painéis ativos e estados de leitura técnica para expressar pensamento sistêmico.",
        technical:
          "Desenvolvido como rota responsiva em Next.js com Tailwind CSS, estados de motion e módulos de interface componentizados.",
        proves:
          "Habilidade de projetar interfaces técnicas densas mantendo hierarquia impecável e facilidade de navegação.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/LegisFlow",
      category: "Compliance Jurídico",
      name: "LegisFlow",
      description:
        "Monitoramento automatizado de compliance para times jurídicos. Acompanhe mudanças regulatórias, gerencie obrigações e mantenha-se pronto para auditorias.",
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
        "Demonstrar um fluxo B2B confiável de compliance com validações robustas, redação corporativa precisa e funil de conversão claro.",
      interaction:
        "Pipeline de formulário de leads, validação no servidor, cartões de obrigações e narrativa de produto orientada a auditoria.",
      role: "Implementação full-stack, fluxo de validação e UI de produto B2B",
      proof: "Pipeline de leads com Server Actions, validação via Zod e copy de produto crível voltada a compliance.",
      strength: "Fluxos de negócio e UI de produto focada em conversão",
      outcome:
        "Mostra a capacidade de Gabriel em conectar o refino de frontend à validação de backend e regras reais de negócio.",
      caseStudy: {
        challenge:
          "Apresentar uma solução de compliance de forma confiável, funcional e preparada para conversão corporativa.",
        design:
          "Adotou cartões de obrigações claros, linguagem corporativa auditável e estética B2B contida para transmitir alta credibilidade.",
        technical:
          "Tratamento de formulários com Next.js Server Actions, validação rigorosa com Zod, estados tipados e UI responsiva.",
        proves:
          "Visão full-stack de produto, disciplina em validação de dados e habilidade para traduzir regras complexas em fluxos intuitivos.",
      },
      complexity: { ui: 4, motion: 2, threeD: 0, backend: 4 },
    },
    {
      slug: "/CinematicInkConcrete",
      category: "Livraria / Editorial",
      name: "Cinematic Ink & Concrete",
      description:
        "Landing page de livraria com tipografia editorial marcante, lombadas interativas com arraste mecânico e motion no padrão de arquivo histórico.",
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
        "Criar uma vitrine cultural táctil com tipografia pesada, textura de concreto e atmosfera de acervo histórico.",
      interaction:
        "Interação de lombadas de livros, recortes fotográficos, painéis sobrepostos e transições editoriais acolhedoras.",
      role: "Desenvolvimento frontend, UI editorial e direção de arte atmosférica",
      proof: "Conceito de catálogo cultural com tipografia táctil, motion mecânico e linguagem visual de curadoria.",
      strength: "Atmosfera editorial e storytelling de marca",
      outcome:
        "Evidencia a capacidade de Gabriel de adaptar a direção de UI ao universo particular e ao público de cada marca.",
      caseStudy: {
        challenge:
          "Transformar o conceito de livraria em uma experiência digital com atmosfera, sensação táctil e forte identidade editorial.",
        design:
          "Combinou tipografia marcante, texturas inspiradas em concreto, ritmo de lombadas e composição fotográfica quente.",
        technical:
          "Construído em Next.js, Tailwind CSS, seções editoriais responsivas e detalhes de interação orientados a motion.",
        proves:
          "Habilidade de conceber experiências de marca autorais e autênticas, fugindo de templates padronizados.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/Densify",
      category: "Fitness & Nutrição",
      name: "Densify",
      description:
        "Aplicativo de alta densidade para treinos e nutrição. Resultados de hipertrofia em sessões de 40 minutos mesmo para agendas desafiadoras.",
      accent: "#6aabf0",
      accentDim: "rgba(106,171,240,0.07)",
      accentBorder: "rgba(106,171,240,0.18)",
      accentGlow: "rgba(106,171,240,0.28)",
      tag: "FITNESS",
      dot: "#6aabf0",
      extras: [{ label: "Comparativo Liquid Glass", href: "/comparison" }],
      technologies: ["Next.js", "Tailwind CSS", "Radix Slider", "Liquid Glass"],
      capabilities: ["Glass UI", "Product UI", "Motion"],
      preview: "glass",
      objective:
        "Apresentar um produto fitness dinâmico com utilidade rápida, controles refinados e densidade visual de aplicativo.",
      interaction:
        "Controles interativos de calculadora, superfícies em liquid glass, rota de comparativo e seções de dashboard de produto.",
      role: "Desenvolvimento frontend, UI de produto e controles interativos",
      proof: "Interface de produto fitness com densidade de app, controles de calculadora e sistema visual em liquid glass.",
      strength: "Refino de produto e utilidade interativa",
      outcome:
        "Demonstra que Gabriel sabe construir páginas comerciais de produto altamente utilizáveis, modernas e com foco em conversão.",
      caseStudy: {
        challenge:
          "Apresentar um produto fitness para pessoas ocupadas mantendo a interface imediata, sofisticada e prática.",
        design:
          "Adotou seções compactas, superfícies suaves de vidro, controles densos e hierarquia focada em benefícios.",
        technical:
          "Implementou fluxos de calculadora interativa com controles Radix Slider, estilização Tailwind e assets isolados.",
        proves:
          "Competência técnica em UI de produto, controles responsivos, estados de interação e acabamento visual de alto padrão.",
      },
      complexity: { ui: 5, motion: 3, threeD: 0, backend: 0 },
    },
    {
      slug: "/AvantGarde",
      category: "Avant-Garde / Engenharia Criativa",
      name: "Avant-Garde Architecture",
      description:
        "Máquina digital brutalista combinando tipografia de colisão, física inercial Lenis, cursor elástico com blend difference e distorção procedural WebGL.",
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
        "Romper totalmente com UI kits convencionais através de tipografia intransigente, inércia física visceral e arte computacional em WebGL.",
      interaction:
        "Revelação cinética palavra por palavra, cursor vetorial elástico com inversão cromática e travamento de layout caótico para monolítico via GSAP ScrollTrigger.",
      role: "Desenvolvimento criativo, direção de arte digital, arquitetura de shaders GLSL",
      proof: "Landing page brutalista de alto impacto combinando física cinética pesada e deslocamento procedural de vértices na GPU.",
      strength: "Engenharia criativa avant-garde",
      outcome:
        "Evidencia domínio pleno de shaders WebGL, coreografia avançada com GSAP, scroll inercial e brutalismo refinado.",
      caseStudy: {
        challenge:
          "Superar a mesmice estética de templates e cartões arredondados mantendo máxima precisão matemática e alta performance.",
        design:
          "Colisão de serifa Didone clássica com grotesca industrial condensada sob grade assimétrica exposta em carvão mineral e papel osso.",
        technical:
          "Implementado em React 19 com deslocamento Simplex 3D procedural em React Three Fiber, ticker desacoplado do Lenis e GSAP ScrollTrigger.",
        proves:
          "Capacidade de projetar e construir experiências interativas de nível internacional sem dependência de UI kits pré-fabricados.",
      },
      complexity: { ui: 5, motion: 5, threeD: 4, backend: 0 },
    },
    {
      slug: "/Valmont",
      category: "Alta Barbearia & Clube",
      name: "Valmont Barbearia",
      description:
        "Landing page de alta conversão para barbearia premium e clube por assinatura com tema claro/escuro, simulador de economia e agendamento em 3 passos.",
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
        "Construir um funil duplo de alta conversão: atração de novos clientes com primeira visita VIP e retenção contínua via clube de assinatura recorrente.",
      interaction:
        "Alternador fluido de tema claro/escuro, calculadora interativa de economia do plano, agendamento expresso com mensagem formatada para WhatsApp e status em tempo real.",
      role: "Desenvolvimento frontend avant-garde, copywriting comercial e arquitetura de conversão",
      proof:
        "Landing page completa com metadados SEO, schema LocalBusiness estruturado, Phosphor Icons e design responsivo impecável.",
      strength: "Design premium de alta conversão & modelo de assinatura",
      outcome:
        "Demonstra habilidade em unir direção de arte refinada (estilo atelier de luxo) com psicologia de vendas e mecânicas de retenção recorrente.",
      caseStudy: {
        challenge:
          "Transformar a experiência tradicional de barbearia em um clube privado altamente desejável, com foco em previsibilidade de receita.",
        design:
          "Tipografia romana cinzelada combinada com grotesca moderna, paleta âmbar e carvão obsidiana, capítulos numerados e fotografia contextual autêntica.",
        technical:
          "Desenvolvido com React 19, variáveis CSS para duplo tema sem reflow, validação em tempo real e integração direta com WhatsApp concierge.",
        proves:
          "Domínio completo de produto digital, direção de arte para marcas de alto padrão e engenharia frontend de alta performance.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/LexDossier",
      category: "LegalTech / Inteligência Paralegal",
      name: "Helena Prado • LexDossier",
      description:
        "Portfólio de alta performance e landing page de retainer para paralegal sênior, com simulador de diligências em tempo real, desclassificação de dossiês e 100% responsivo para mobile.",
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
        "Converter sócios de escritórios e departamentos jurídicos em clientes de diligências avulsas e assinantes de retainer mensal.",
      interaction:
        "Utilitário interativo de diligências acima da dobra, tarjas de sigilo com revelação interativa, seletor de tema claro/escuro infalível e barra de conversão flutuante mobile.",
      role: "Engenharia frontend avant-garde, copywriting jurídico B2B e arquitetura de conversão",
      proof:
        "Portfólio forense completo com estudos de caso desclassificados, duplo tema e marcação semântica JSON-LD.",
      strength: "Arquitetura de conversão B2B & design editorial de alto padrão",
      outcome:
        "Demonstra habilidade em transformar o operacional burocrático em um centro de comando digital moderno, elegante e de altíssimo impacto.",
      caseStudy: {
        challenge:
          "Transmitir senioridade técnica e segurança jurídica em operações societárias, unindo atração de atos avulsos com contratos contínuos de retainer.",
        design:
          "Estética de dossiê forense desconstruído, tipografia com Fraunces e Plus Jakarta Sans, paleta cobalto e obsidiana com selos notariais.",
        technical:
          "Construído com React 19, cálculo comparativo de economia Retainer vs. CLT, navegação em chips mobile e touch targets ergonômicos.",
        proves:
          "Domínio completo de design systems especializados, psicologia de conversão B2B e performance mobile impecável.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/PrismCrush",
      category: "Bedazzled / Drop Maximalista",
      name: "PrismCrush",
      description:
        "Drop maximalista de óculos em cromo líquido e joias cravejadas em cristais com paralaxe de scroll, customizador ao vivo de cor de cristal, reflexos estourados e passe VIP numerado.",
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
        "Explorar direção de arte maximalista Bedazzled com customização de cristal em tempo real, coreografia de scroll e conversão de drop limitado.",
      interaction:
        "Paralaxe de scroll nos óculos, seletor ao vivo de 4 acabamentos de cristal que re-estilizam toda a página, sacola interativa e geração de passe VIP numerado.",
      role: "Direção de arte, geração de assets autorais e engenharia front-end interativa",
      proof: "Experiência completa de lançamento com fotografia macro autoral, tipografia cromada e responsividade mobile.",
      strength: "Direção de arte maximalista Bedazzled e scroll cinético",
      outcome:
        "Comprova amplitude estética muito além do minimalismo SaaS, dominando brilho especular, rosa neon, cromo líquido e UX de drop.",
      caseStudy: {
        challenge:
          "Traduzir o maximalismo Bedazzled cheio de reflexos estourados em uma página rápida, legível e com cara de campanha de luxo.",
        design:
          "Fundo abissal puro combinado com rosa chiclete neon, tipografia cromada, starbursts de 4 pontas e peças autorais em macro.",
        technical:
          "Desenvolvido em Next.js com Framer Motion scroll transforms, variáveis CSS dinâmicas por cristal e grid responsivo.",
        proves:
          "Versatilidade extrema em direção de arte e engenharia de interfaces de alto impacto visual.",
      },
      complexity: { ui: 5, motion: 5, threeD: 2, backend: 0 },
    },
    {
      slug: "/OddBerry",
      category: "Whimsical / Bebidas Artesanais",
      name: "OddBerry",
      description:
        "Refrigerantes botânicos artesanais com tipografia pixel sobre fotos 35mm vintage, adesivos em stop-motion, mascote morango-olhudo seguindo o cursor e montador de caixa.",
      accent: "#d12040",
      accentDim: "rgba(209,32,64,0.10)",
      accentBorder: "rgba(209,32,64,0.34)",
      accentGlow: "rgba(242,183,5,0.28)",
      tag: "WHIMSICAL",
      dot: "#d12040",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Stop-Motion CSS", "SVG Interativo", "Nano Banana Assets"],
      capabilities: ["Editorial", "Motion", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Entregar uma marca indie com estranheza boa, acabamento artesanal e zero clichê de template corporativo.",
      interaction:
        "Mascote morango com olhos esbugalhados seguindo o mouse em passos secos, mixador de 3 sabores em flipbook e montador de caixa de 6 garrafas.",
      role: "Direção de arte, direção visual 35mm e engenharia frontend stop-motion",
      proof: "Landing completa misturando fonte pixel Silkscreen com serifa Cormorant Garamond e zero sans-serif.",
      strength: "Direção de arte artesanal Whimsical e animação stop-motion",
      outcome:
        "Mostra domínio criativo de marcas de consumo com personalidade forte, humor tátil e fluxo comercial real.",
      caseStudy: {
        challenge:
          "Traduzir o universo artesanal Whimsical com colagens e mascote em uma loja clara, rápida e memorável.",
        design:
          "Papel creme vintage combinado com vermelho framboesa, azul cobalto guache, fita mostarda e fotografias autorais em 35mm.",
        technical:
          "Construído em Next.js com rastreamento quantizado de olhos em SVG, animações CSS steps() e montador de caixa ao vivo.",
        proves:
          "Capacidade de criar experiências de marca autorais com altíssimo carisma visual em desktop e mobile.",
      },
      complexity: { ui: 5, motion: 5, threeD: 0, backend: 0 },
    },
    {
      slug: "/TemFeira",
      externalUrl: "https://temfeira.app.br",
      category: "Produto em Produção · PWA + Mapa WebGL",
      name: "Tem Feira?",
      description:
        "PWA mobile-first em produção com mais de 108 feiras livres, noturnas e especiais em Goiânia e Aparecida, filtro em tempo real de abertas agora, mapa vetorial MapLibre GL e backend Cloudflare Workers + D1.",
      accent: "#22C55E",
      accentDim: "rgba(34,197,94,0.12)",
      accentBorder: "rgba(34,197,94,0.40)",
      accentGlow: "rgba(34,197,94,0.32)",
      tag: "EM PRODUÇÃO",
      dot: "#22C55E",
      extras: [{ label: "Índice de Feiras", href: "https://temfeira.app.br/feiras/" }],
      technologies: ["React 19", "Vite 6", "MapLibre GL", "Cloudflare Workers", "Cloudflare D1", "Tailwind CSS v4", "PWA"],
      capabilities: ["Live Product", "Product UI", "WebGL", "Motion", "Forms"],
      preview: "glass",
      objective:
        "Responder em segundos 'qual feira está acontecendo agora perto de mim?' sem login, com performance de PWA e dados confiáveis.",
      interaction:
        "Mapa vetorial WebGL com pins ao vivo de status, busca fuzzy, filtros por dia/turno, bottom sheet gestual no mobile, rotas no Maps/Waze e formulários de colaboração.",
      role: "Concepção de produto, engenharia full-stack, mapa WebGL MapLibre, branding e SEO local",
      proof: "PWA público no ar em domínio próprio servindo 108+ feiras geocodificadas com sitemap/JSON-LD automatizado e triagem em Cloudflare D1.",
      strength: "Produto real no ar com mapa WebGL e backend na edge",
      outcome:
        "Prova capacidade de tirar um produto útil do zero até produção real: dados geográficos, identidade visual, PWA, SEO e banco na edge.",
      caseStudy: {
        challenge:
          "Transformar listas fragmentadas de feiras municipais em um mapa instantâneo filtrado por horário real e proximidade no celular.",
        design:
          "Identidade própria inspirada em toldo de banca, badges de status em alto contraste, mapa vetorial limpo e gaveta gestual Vaul.",
        technical:
          "React 19 + MapLibre GL sobre tiles OpenFreeMap, busca uFuzzy, API em Cloudflare Workers + D1 e geração automática de SEO no build.",
        proves:
          "Entrega real de ponta a ponta: UI espacial, performance mobile, persistência na edge e acabamento de produto.",
      },
      complexity: { ui: 5, motion: 4, threeD: 2, backend: 5 },
    },
    {
      slug: "/Desempata",
      externalUrl: "https://desempata.vercel.app",
      category: "Produto em Produção · Tempo Real SSE",
      name: "Desempata",
      description:
        "Decisor compartilhável em produção para grupos resolverem escolhas sem cadastro: votação direta, sorteio e Modo Desempata por eliminação de rodadas com atualização em tempo real via SSE e PostgreSQL.",
      accent: "#14B8A6",
      accentDim: "rgba(20,184,166,0.12)",
      accentBorder: "rgba(20,184,166,0.40)",
      accentGlow: "rgba(20,184,166,0.32)",
      tag: "EM PRODUÇÃO",
      dot: "#14B8A6",
      extras: [],
      technologies: ["React", "Monorepo TypeScript", "Node.js", "Prisma", "Supabase PostgreSQL", "SSE Tempo Real", "Vitest"],
      capabilities: ["Live Product", "Product UI", "Forms", "Editorial"],
      preview: "blueprint",
      objective:
        "Resolver decisões de grupo em segundos com um link compartilhável — sem cadastro e sem transformar escolha simples em reunião.",
      interaction:
        "Criação sem login com templates prontos, cofre local de controle do anfitrião, voto anônimo anti-duplicidade, atualização via SSE e eliminação por rodadas.",
      role: "Arquitetura full-stack, monorepo TypeScript, backend SSE em tempo real e UI/UX",
      proof: "Aplicação pública no ar em Vercel + Render + Supabase PostgreSQL com suíte automatizada em Vitest.",
      strength: "Arquitetura full-stack em tempo real e UX editorial limpa",
      outcome:
        "Prova domínio de produto real: monorepo tipado, validação compartilhada, streams em tempo real e interface bilíngue intuitiva.",
      caseStudy: {
        challenge:
          "Oferecer votação em múltiplas rodadas em tempo real com bloqueio de voto duplicado e recuperação do controle sem exigir conta.",
        design:
          "Tipografia editorial serifada combinada com cards de votação ao vivo, feedback claro de eliminação e suporte PT/EN.",
        technical:
          "Monorepo TypeScript (@desempata/web, api, shared, validation) com Prisma + PostgreSQL, eventos SSE e testes Vitest.",
        proves:
          "Engenharia full-stack de produção: modelagem de banco, tempo real, organização de monorepo e sensibilidade de UX.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 5 },
    },
    {
      slug: "/Brasa62",
      category: "Negócios Locais · Hamburgueria & Delivery",
      name: "Brasa 62",
      description:
        "Cardápio digital sem taxa de aplicativo com comanda térmica ao vivo em papel kraft, personalizador de smash burgers (tamanho, adicionais e observação), QR de mesa e pedido formatado direto no WhatsApp.",
      accent: "#E59E1F",
      accentDim: "rgba(229,158,31,0.12)",
      accentBorder: "rgba(229,158,31,0.40)",
      accentGlow: "rgba(229,158,31,0.32)",
      tag: "NEGÓCIO LOCAL",
      dot: "#E59E1F",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Pedido WhatsApp", "Comanda Térmica UI", "Nano Banana Assets"],
      capabilities: ["Local Business", "Product UI", "Forms", "Editorial"],
      preview: "atelier",
      objective:
        "Substituir a taxa de 27% dos apps de delivery por um balcão digital rápido no link da bio que entrega o pedido pronto e formatado no WhatsApp.",
      interaction:
        "Status aberto agora ao vivo, cardápio por categorias, personalizador tátil de carne e adicionais, comanda térmica com impressão de linhas, modal de QR da mesa e prévia real do WhatsApp.",
      role: "Direção de arte, UX de conversão local, direção fotográfica e engenharia frontend",
      proof: "Fluxo completo de delivery pensado para celular 9:16 com zero cadastro e mensagem pronta para fechar no WhatsApp.",
      strength: "Venda direta no WhatsApp e estética de chapa & comanda",
      outcome:
        "Prova como frontend autoral resolve dor real de faturamento de negócios locais com experiência superior a aplicativos genéricos.",
      caseStudy: {
        challenge:
          "Criar um pedido de hamburgueria rápido o suficiente para celular sem cair no visual genérico de cardápios de template.",
        design:
          "Combinou fundo carvão de chapa com comanda térmica em papel kraft serrilhado, Fraunces editorial e preços tabulares em JetBrains Mono.",
        technical:
          "Implementou carrinho reativo, cálculo ao vivo de tamanho/adicionais, alternância entrega/retirada, QR Code de mesa em SVG e gerador de mensagem WhatsApp.",
        proves:
          "Execução comercial direta para negócios locais com foco em conversão móvel imediata.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/AtelierVeranda",
      category: "Negócios Locais · Studio de Unhas & Cílios",
      name: "Atelier Veranda",
      description:
        "Lookbook editorial iluminado para studio de unhas em gel, cílios e sobrancelhas na paleta Veranda Blue, Lychee, Melon e Cupid Pink — com galeria por categoria, pacotes, cupom 1ª visita, indique uma amiga e agenda de bolso no WhatsApp.",
      accent: "#6BB1AD",
      accentDim: "rgba(107,177,173,0.14)",
      accentBorder: "rgba(107,177,173,0.42)",
      accentGlow: "rgba(230,116,142,0.30)",
      tag: "NEGÓCIO LOCAL",
      dot: "#E6748E",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Agenda WhatsApp", "Lookbook Editorial", "Nano Banana Assets"],
      capabilities: ["Local Business", "Editorial", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Transformar o link da bio de um studio de beleza em um lookbook editorial que vende e agenda sozinho no WhatsApp enquanto a profissional atende.",
      interaction:
        "Tríptico editorial clicável, galeria filtrável com escolha direta do procedimento, pacotes com economia, cupom 15% OFF em 1 clique, convite 'Indique uma Amiga' e agenda de bolso.",
      role: "Direção de arte, harmonização de paleta, direção fotográfica editorial e engenharia frontend",
      proof: "Fluxo completo mobile-first para público feminino com agendamento rápido e prévia pronta para WhatsApp.",
      strength: "Lookbook editorial feminino e agendamento ágil no WhatsApp",
      outcome:
        "Demonstra amplitude estética real — indo de hamburgueria de chapa a studio feminino editorial com foco em conversão local.",
      caseStudy: {
        challenge:
          "Substituir links da bio genéricos por uma vitrine fotográfica desejável que conduz a cliente ao horário marcado em poucos toques.",
        design:
          "Harmonizou Veranda Blue, Sky Cloud, Lychee, Melon e Cupid Pink com Bodoni Moda serifada e preços tabulares em destaque.",
        technical:
          "Implementou galeria filtrável, cálculo ao vivo do cupom PRIMEIRAVEZ, gerador de indicação no WhatsApp e gaveta de agenda com trava de scroll.",
        proves:
          "Domínio de estética editorial feminina aliado a conversão prática para profissionais autônomas.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/OficinaFreijo",
      category: "Negócios Locais · Marcenaria Sob Medida",
      name: "Oficina Freijó",
      description:
        "Prancheta mobile-first de orçamento para marcenaria sob medida: régua de metragem linear, 4 amostras táteis de MDF, elevação técnica paramétrica ao vivo, obras executadas e pré-orçamento formatado no WhatsApp.",
      accent: "#C69B6D",
      accentDim: "rgba(198,155,109,0.14)",
      accentBorder: "rgba(198,155,109,0.42)",
      accentGlow: "rgba(140,88,53,0.32)",
      tag: "NEGÓCIO LOCAL",
      dot: "#C69B6D",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Simulador de Orçamento", "Planta SVG Paramétrica", "Lead WhatsApp"],
      capabilities: ["Local Business", "Product UI", "Forms", "Editorial"],
      preview: "blueprint",
      objective:
        "Qualificar leads de ticket alto antes do primeiro contato no WhatsApp: o cliente simula ambiente, metragem, MDF e ferragens sozinho e já chega pronto para fechar.",
      interaction:
        "Prancheta em 3 passos, elevação técnica SVG que muda ao vivo com ambiente/metragem/cor de MDF, botão 'Simular parecido' nas obras, processo em 4 etapas e FAQ de objeções.",
      role: "Direção de arte, arquitetura CRO, simulador interativo e engenharia frontend",
      proof: "Fluxo completo mobile-first de pré-orçamento transparente que entrega ambiente, medidas, padrão de MDF e faixa estimada direto no WhatsApp.",
      strength: "Simulador de orçamento de alto ticket & prancheta paramétrica",
      outcome:
        "Mostra versatilidade além de agenda e delivery, resolvendo captação qualificada para prestadores de serviço sob medida.",
      caseStudy: {
        challenge:
          "Acabar com mensagens vagas ('quanto custa uma cozinha?') oferecendo estimativa transparente sem exigir cadastro nem formulário longo.",
        design:
          "Combinou linho mineral (#F4EFE6), nogueira escura (#241E1A), tons de madeira Freijó e cotas verticais rotacionadas com Instrument Serif + Space Mono.",
        technical:
          "Implementou elevação técnica SVG paramétrica sincronizada à metragem e cor do MDF, cálculo de faixa em tempo real e envio estruturado para WhatsApp.",
        proves:
          "Engenharia de conversão prática para negócios locais de alto ticket.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/Navalha62",
      category: "Negócios Locais · Barbearia Urbana",
      name: "Navalha 62",
      description:
        "Barbearia popular de bairro (R$15–55) mobile-first com agendamento em 3 toques na primeira dobra (serviço + barbeiro + horário → senha da cadeira no WhatsApp 24h), simulador de Clube Mensal, equipe e mapa.",
      accent: "#1446C8",
      accentDim: "rgba(20,70,200,0.12)",
      accentBorder: "rgba(20,70,200,0.40)",
      accentGlow: "rgba(201,36,46,0.28)",
      tag: "NEGÓCIO LOCAL",
      dot: "#1446C8",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Agenda 24h WhatsApp", "Simulador Clube", "UI Mecânica"],
      capabilities: ["Local Business", "Product UI", "Forms"],
      preview: "blueprint",
      objective:
        "Permitir que o cliente agende o corte às 23h em 20 segundos sem o barbeiro precisar responder ninguém no direct — com simulador do Clube Mensal de R$ 89.",
      interaction:
        "Listra animada de poste de barbearia, agendamento mecânico em 3 toques, senha da cadeira ao vivo pro WhatsApp, simulador de economia do clube e mapa de bairro.",
      role: "Direção de arte, arquitetura CRO, UX mobile-first e engenharia frontend",
      proof: "Estética clara de azulejo urbano e azul cobalto em contraste direto com o Valmont premium — feita para volume real de bairro.",
      strength: "Agendamento 24h em 3 toques & simulador de clube popular",
      outcome:
        "Mostra domínio comercial tanto no nicho premium (Valmont) quanto no varejo popular de alto volume.",
      caseStudy: {
        challenge:
          "Acabar com a troca infinita de mensagens para marcar corte sem obrigar o cliente de bairro a baixar aplicativo.",
        design:
          "Azulejo cerâmico claro (#F7F6F2), azul cobalto elétrico (#1446C8), vermelho poste (#C9242E) e Archivo Black com micro-snaps mecânicos.",
        technical:
          "Estado reativo de agendamento em 3 passos, geração automática de mensagem no WhatsApp, simulador de economia mensal e FAQ nativo.",
        proves:
          "UX prática de conversão mobile 9:16 para barbearias de bairro.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/ClinicaAlvorada",
      category: "Negócios Locais · Odontologia Estética",
      name: "Clínica Alvorada",
      description:
        "Clínica odontológica editorial com slider interativo Antes/Depois em clip-path, tratamentos explicados com 'Para quem é', registro CRO-GO, FAQ de objeções (dor, preço, convênio) e agendamento de avaliação no WhatsApp.",
      accent: "#183A37",
      accentDim: "rgba(24,58,55,0.12)",
      accentBorder: "rgba(24,58,55,0.38)",
      accentGlow: "rgba(143,81,43,0.28)",
      tag: "NEGÓCIO LOCAL",
      dot: "#8F512B",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Slider Antes/Depois", "UX Autoridade CRO", "Avaliação WhatsApp"],
      capabilities: ["Local Business", "Editorial", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Gerar autoridade clínica imediata quando o paciente pesquisa no Google antes de marcar — unindo CRO-GO, comparativo Antes/Depois e agendamento sem atrito no WhatsApp.",
      interaction:
        "Slider Antes/Depois arrastável com clip-path em 3 casos, blocos 'Para quem é' que pré-preenchem a avaliação, corpo clínico com CRO, mapa do Setor Marista e FAQ de objeções.",
      role: "Direção de arte clínica, arquitetura CRO, direção fotográfica e engenharia frontend",
      proof: "Página de clínica de alto ticket que substitui templates frios de saúde por calma editorial e conversão direta no WhatsApp.",
      strength: "Autoridade clínica & slider Antes/Depois em clip-path",
      outcome:
        "Completa as 5 páginas de negócios locais provando conversão em saúde e serviços de alto ticket.",
      caseStudy: {
        challenge:
          "Transmitir confiança clínica e reduzir o medo de dentista sem parecer site genérico de plano de saúde.",
        design:
          "Porcelana clara (#F5F7F6), verde-sálvia profundo (#183A37), azul-gelo (#D7E6E4) e cobre clínico (#8F512B) com Newsreader serifada e transições em clip-path.",
        technical:
          "Slider pointer/touch em clip-path, FAQ acessível sobre dor/preço/convênio e agendamento estruturado pro WhatsApp.",
        proves:
          "Acabamento profissional de alto ticket para clínicas e especialistas da saúde.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/AeroWave",
      category: "Y2K / Frutiger Aero OS",
      name: "AeroWave 2000",
      description:
        "Desktop interativo AERO.OS 2002 com janelas translúcidas Aqua arrastáveis, Chrome Media Player com sintetizador Web Audio API ao vivo, 3 acabamentos translúcidos e modo glitch CRT.",
      accent: "#0078ff",
      accentDim: "rgba(0,120,255,0.10)",
      accentBorder: "rgba(76,214,255,0.40)",
      accentGlow: "rgba(76,214,255,0.32)",
      tag: "Y2K AERO",
      dot: "#4cd6ff",
      extras: [],
      technologies: ["Next.js", "Web Audio API", "Tailwind CSS", "OS Interativo", "Nano Banana Assets"],
      capabilities: ["Motion", "Product UI", "Editorial", "Forms"],
      preview: "glass",
      objective:
        "Sair totalmente do formato tradicional de landing page transformando o lançamento de um disc player 2002 em um desktop Frutiger Aero vivo.",
      interaction:
        "Janelas translúcidas Aqua arrastáveis, sintetizador Web Audio com 3 faixas Y2K, equalizador LCD, CD girando, troca de carcaças e botão de glitch.",
      role: "Engenharia criativa frontend, síntese Web Audio procedural e direção de arte Y2K",
      proof: "Desktop Y2K completo com curvas orgânicas glossy, cromo líquido e fotografia de produto 2002.",
      strength: "Interação fora da caixinha e estética Frutiger Aero glossy",
      outcome:
        "Mostra versatilidade total fora do brutalismo, dominando curvas orgânicas, áudio procedural no navegador e janelas interativas.",
      caseStudy: {
        challenge:
          "Criar uma vitrine de hardware Y2K radicalmente diferente de uma página comum sem perder usabilidade no celular.",
        design:
          "Céu ciano solar Frutiger Aero, janelas de vidro Aqua translúcido, player em cromo líquido e tipografia Orbitron + Share Tech Mono.",
        technical:
          "Sintetizador Web Audio API sem arquivos MP3, arraste de janelas com empilhamento de z-index e dock adaptativa para mobile.",
        proves:
          "Capacidade de inventar paradigmas próprios de interface na web com acabamento de produto.",
      },
      complexity: { ui: 5, motion: 5, threeD: 1, backend: 0 },
    },
    {
      slug: "/NoctisAtelier",
      category: "Dark Gótico / Perfumaria de Nicho",
      name: "NoctisAtelier",
      description:
        "Casa de perfumaria gótica emoldurada em arcos ogivais de catedral, tipografia blackletter Nosferatu, lanterna de chiaroscuro revelando filigranas na sombra e transições puras em clip-path.",
      accent: "#a30f24",
      accentDim: "rgba(163,15,36,0.12)",
      accentBorder: "rgba(230,226,232,0.28)",
      accentGlow: "rgba(163,15,36,0.34)",
      tag: "DARK GÓTICO",
      dot: "#a30f24",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Máscaras Clip-Path", "Lanterna Chiaroscuro", "Nano Banana Assets"],
      capabilities: ["Editorial", "Motion", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Criar um universo de luxo gótico atmosférico com silhuetas de catedral, cromo espinhoso e vermelho sangue profundo — zero brutalismo quadrado.",
      interaction:
        "Lanterna de chiaroscuro no cursor iluminando filigranas ocultas, troca de elixires por máscara de arco ogival sem fade, pirâmide olfativa interativa e lacre de cera carmesim.",
      role: "Direção de arte, fotografia chiaroscuro autoral e engenharia frontend atmosférica",
      proof: "Grimório olfativo completo com UnifrakturMaguntia, EB Garamond, Cinzel Decorative e contraste WCAG AAA.",
      strength: "Atmosfera dark gótica de luxo e transições por máscara",
      outcome:
        "Fecha o quarteto autoral provando domínio completo sobre tipografia gótica, luz dramática e design de luxo não-convencional.",
      caseStudy: {
        challenge:
          "Construir uma estética dark gótica dramática com altíssima legibilidade (WCAG AAA) fugindo completamente de templates escuros de SaaS.",
        design:
          "Veludo obsidiana com prata antiga, carmesim profundo, arcos ogivais pontiagudos e fotografia chiaroscuro sob medida.",
        technical:
          "Next.js com variáveis CSS da lanterna em rAF sem re-render, transições exclusivas em clip-path/íris e responsividade fluida.",
        proves:
          "Narrativa visual de alto luxo e versatilidade estética extrema no portfólio.",
      },
      complexity: { ui: 5, motion: 5, threeD: 0, backend: 0 },
    },
  ],
  es: [
    {
      slug: "/Nexa",
      category: "SaaS B2B / Operaciones",
      name: "Nexa",
      description:
        "Plataforma SaaS orientada a la conversión, con una narrativa de producto completa, planes, preguntas frecuentes y captación de oportunidades mediante WhatsApp.",
      accent: "#c7ff48",
      accentDim: "rgba(199,255,72,0.07)",
      accentBorder: "rgba(199,255,72,0.24)",
      accentGlow: "rgba(199,255,72,0.20)",
      tag: "SAAS",
      dot: "#c7ff48",
      extras: [{ label: "Flujo de contacto", href: "/Nexa/contato" }],
      technologies: ["Next.js", "Tailwind CSS", "Aceternity UI", "WhatsApp"],
      capabilities: ["Motion", "Forms", "Product UI"],
      preview: "compliance",
      objective:
        "Construir un recorrido de conversión B2B completo, desde el posicionamiento del producto hasta una conversación cualificada por WhatsApp.",
      interaction:
        "Superficies luminosas, tarjetas reactivas, carrusel de marcas, FAQ desplegable, navegación adaptable y transferencia a WhatsApp con mensaje preparado.",
      role: "Desarrollo frontend, dirección de arte SaaS y arquitectura de conversión",
      proof:
        "Embudo SaaS multipágina con módulos de producto adaptables, precios, prueba social, FAQ y flujo de contacto.",
      strength: "Sistema SaaS orientado a conversión",
      outcome:
        "Demuestra la capacidad de Gabriel para estructurar, diseñar e implementar una landing comercial completa con fundamentos sólidos de rendimiento.",
      caseStudy: {
        challenge:
          "Convertir una propuesta B2B amplia en un recorrido claro, creíble y orientado a resultados.",
        design:
          "Combinó composición editorial, una paleta suave de ciruela, melocotón y hielo, y microinteracciones discretas para aportar cercanía sin perder precisión.",
        technical:
          "Construida con rutas Next.js renderizadas en servidor, interacciones de cliente aisladas, CSS adaptable, metadatos e integración con WhatsApp.",
        proves:
          "Ejecución integral de landing pages: marca, narrativa de producto, UI adaptable, SEO y conversión de oportunidades.",
      },
      complexity: { ui: 5, motion: 3, threeD: 0, backend: 1 },
    },
    {
      slug: "/SculptedSilence",
      category: "Moda / Editorial",
      name: "Sculpted Silence",
      description:
        "Atelier digital de lujo sereno, con asimetría arquitectónica y un lenguaje de movimiento editorial deliberadamente pausado.",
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
        "Presentar composición refinada, movimiento contenido y dirección de arte de alta costura en formato landing page.",
      interaction:
        "Apariciones pausadas, secciones guiadas por fotografía, hovers sutiles y un ritmo editorial cinematográfico.",
      role: "Desarrollo frontend, dirección visual y composición adaptable",
      proof:
        "Interfaz editorial de alto nivel con animación refinada y una narrativa conducida por imágenes.",
      strength: "Composición de UI para marcas de lujo",
      outcome:
        "Demuestra que Gabriel sabe crear experiencias de marca sofisticadas mediante espaciado preciso, ritmo y una jerarquía visual impecable.",
      caseStudy: {
        challenge:
          "Traducir una atmósfera editorial de moda a una landing page que transmita exclusividad, calma e intención.",
        design:
          "Utilizó asimetría, contraste sobrio, transiciones pausadas y un ritmo editorial espacioso para preservar la elegancia.",
        technical:
          "Desarrollada con Next.js, Tailwind CSS, estilos aislados por ruta, secciones adaptables y composición sensible al movimiento.",
        proves:
          "Criterio visual, dirección de arte y ejecución frontend preparada para producción en marcas premium.",
      },
      complexity: { ui: 5, motion: 3, threeD: 0, backend: 0 },
    },
    {
      slug: "/SpectralCore",
      category: "Interactivo / 3D",
      name: "Spectral Core",
      description:
        "Landing WebGL con núcleo de neón reactivo, controles de inspección orbital, iluminación cinematográfica y posprocesamiento bloom.",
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
        "Demostrar capacidad técnica en WebGL inmersivo mediante materiales reactivos, control de cámara y renderizado cinematográfico.",
      interaction:
        "El hover altera el material, el clic carga la capa exterior, OrbitControls permite inspeccionar el objeto en 360° y bloom completa la escena.",
      role: "Ingeniería frontend creativa, diseño de escena WebGL y lógica de interacción",
      proof:
        "Escena interactiva con Three.js, controles de cámara, estados dinámicos de materiales y posprocesamiento.",
      strength: "Tecnología creativa e interacción 3D",
      outcome:
        "Evidencia que Gabriel puede ir más allá de la UI convencional y crear experiencias inmersivas en el navegador con herramientas profesionales.",
      caseStudy: {
        challenge:
          "Crear un proyecto que demostrara amplitud técnica mediante WebGL interactivo sin sacrificar la claridad propia de una landing page.",
        design:
          "Centró la composición en un núcleo de neón con iluminación cinematográfica, inspección orbital y una atmósfera de alto contraste.",
        technical:
          "Implementado con React Three Fiber, Drei, shaders y materiales Three.js, OrbitControls y bloom de posprocesamiento.",
        proves:
          "Dominio de renderizado 3D, diseño de interacción, ritmo de animación y stacks frontend avanzados.",
      },
      complexity: { ui: 3, motion: 4, threeD: 5, backend: 0 },
    },
    {
      slug: "/DraftedObsidian",
      category: "Ingeniería / Portafolio",
      name: "Drafted Obsidian",
      description:
        "Portafolio brutalista espacial con retícula de coordenadas reactiva, módulos tipo ficha técnica y narrativa de sistema con estética de terminal.",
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
        "Presentar el trabajo de ingeniería como un sistema preciso, con estructura de especificación técnica y ritmo visual brutalista.",
      interaction:
        "Retícula reactiva al cursor, paneles activos, módulos densos y estados de exploración de alto contraste.",
      role: "Desarrollo frontend, dirección de UI técnica y sistema de motion",
      proof:
        "Portafolio técnico denso con retícula dinámica de coordenadas y módulos de contenido inspirados en sistemas.",
      strength: "Narrativa técnica y sistemas de interfaz",
      outcome:
        "Posiciona a Gabriel como un desarrollador capaz de comunicar trabajo técnico complejo con estructura, ritmo y seguridad.",
      caseStudy: {
        challenge:
          "Hacer que el trabajo de ingeniería resultara preciso y memorable sin recurrir al formato genérico de portafolio.",
        design:
          "Empleó contraste brutalista, secciones tipo ficha técnica, paneles activos y estados de escaneo para expresar pensamiento sistémico.",
        technical:
          "Desarrollado como ruta adaptable en Next.js con Tailwind CSS, estados de motion y módulos de interfaz componentizados.",
        proves:
          "Capacidad para diseñar interfaces técnicas densas sin perder jerarquía ni facilidad de uso.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/LegisFlow",
      category: "Cumplimiento normativo",
      name: "LegisFlow",
      description:
        "Supervisión automatizada del cumplimiento para equipos jurídicos: cambios regulatorios, obligaciones y preparación para auditorías en un solo flujo.",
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
        "Demostrar un flujo B2B de cumplimiento fiable, con validación rigurosa, redacción operativa y una conversión clara.",
      interaction:
        "Captación de oportunidades, validación en servidor, tarjetas de obligaciones y narrativa de producto orientada a auditorías.",
      role: "Implementación full-stack, flujo de validación y UI de producto B2B",
      proof:
        "Flujo de oportunidades con Server Actions, validación mediante Zod y copy de producto creíble para el ámbito normativo.",
      strength: "Flujos de negocio y UI orientada a conversión",
      outcome:
        "Muestra cómo Gabriel conecta el acabado frontend con validación backend y requisitos reales de negocio.",
      caseStudy: {
        challenge:
          "Presentar una solución de cumplimiento de forma creíble, operativa y preparada para convertir clientes corporativos.",
        design:
          "Utilizó tarjetas de obligaciones claras, lenguaje apto para auditorías y una estética B2B contenida para reforzar la confianza.",
        technical:
          "Formularios con Next.js Server Actions, validación tipada mediante Zod y una interfaz adaptable.",
        proves:
          "Pensamiento full-stack, disciplina de validación y capacidad para convertir reglas de negocio en flujos intuitivos.",
      },
      complexity: { ui: 4, motion: 2, threeD: 0, backend: 4 },
    },
    {
      slug: "/CinematicInkConcrete",
      category: "Librería / Editorial",
      name: "Cinematic Ink & Concrete",
      description:
        "Landing de librería con tipografía editorial contundente, lomos arrastrables y movimiento inspirado en archivos culturales.",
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
        "Crear un escaparate cultural táctil mediante tipografía contundente, textura de hormigón y atmósfera de archivo.",
      interaction:
        "Movimiento de lomos, recortes de imagen, paneles superpuestos y transiciones editoriales cálidas.",
      role: "Desarrollo frontend, UI editorial y dirección de arte atmosférica",
      proof:
        "Concepto de escaparate cultural con tipografía táctil, movimiento mecánico y lenguaje visual de archivo.",
      strength: "Atmósfera editorial y narrativa de marca",
      outcome:
        "Demuestra la capacidad de Gabriel para adaptar la dirección de interfaz al universo y al público específicos de cada marca.",
      caseStudy: {
        challenge:
          "Convertir una librería en una experiencia digital con atmósfera, tactilidad y una identidad editorial sólida.",
        design:
          "Combinó tipografía contundente, texturas inspiradas en hormigón, ritmo de lomos y composición fotográfica cálida.",
        technical:
          "Construida con Next.js, Tailwind CSS, secciones editoriales adaptables y detalles de interacción guiados por motion.",
        proves:
          "Capacidad para crear experiencias de marca diferenciadas en lugar de landing pages basadas en plantillas.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/Densify",
      category: "Fitness y nutrición",
      name: "Densify",
      description:
        "Aplicación de entrenamiento y nutrición de alta densidad: resultados de hipertrofia en sesiones de 40 minutos incluso con agendas exigentes.",
      accent: "#6aabf0",
      accentDim: "rgba(106,171,240,0.07)",
      accentBorder: "rgba(106,171,240,0.18)",
      accentGlow: "rgba(106,171,240,0.28)",
      tag: "FITNESS",
      dot: "#6aabf0",
      extras: [{ label: "Comparativa Liquid Glass", href: "/comparison" }],
      technologies: ["Next.js", "Tailwind CSS", "Radix Slider", "Liquid Glass"],
      capabilities: ["Glass UI", "Product UI", "Motion"],
      preview: "glass",
      objective:
        "Presentar un producto fitness compacto, útil desde el primer momento y con controles pulidos y densidad de aplicación.",
      interaction:
        "Calculadora interactiva, superficies Liquid Glass, ruta comparativa y secciones de producto inspiradas en dashboards.",
      role: "Desarrollo frontend, UI de producto y controles interactivos",
      proof:
        "Interfaz fitness con densidad de aplicación, controles de cálculo y un sistema visual Liquid Glass.",
      strength: "Acabado de producto y utilidad interactiva",
      outcome:
        "Demuestra que Gabriel puede construir páginas comerciales modernas, usables y orientadas a conversión.",
      caseStudy: {
        challenge:
          "Presentar un producto fitness para personas con poco tiempo mediante una experiencia inmediata, pulida y práctica.",
        design:
          "Utilizó secciones compactas, superficies de vidrio suaves, controles densos y una jerarquía centrada en beneficios.",
        technical:
          "Implementó calculadoras interactivas, controles Radix Slider, estilos Tailwind y recursos aislados por ruta.",
        proves:
          "Dominio de UI de producto, controles adaptables, estados de interacción y acabado visual para páginas comerciales.",
      },
      complexity: { ui: 5, motion: 3, threeD: 0, backend: 0 },
    },
    {
      slug: "/AvantGarde",
      category: "Avant-Garde / Ingeniería Creativa",
      name: "Avant-Garde Architecture",
      description:
        "Máquina digital brutalista que integra tipografía de choque, física de inercia Lenis, cursor elástico con mezcla difference y distorsión procedural WebGL.",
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
        "Romper con las convenciones de kits de interfaz estándar mediante tipografía radical, inercia física y shaders WebGL.",
      interaction:
        "Revelación cinética de texto, cursor elástico con diferencia cromática y alineación de caos a orden con GSAP ScrollTrigger.",
      role: "Desarrollo creativo, dirección de arte digital, shaders GLSL",
      proof: "Página de aterrizaje brutalista de alta gama que combina física cinética y desplazamiento de vértices procedural en GPU.",
      strength: "Ingeniería creativa avant-garde",
      outcome:
        "Demuestra maestría en shaders WebGL, coreografía avanzada en GSAP, inercia de desplazamiento y brutalismo refinado.",
      caseStudy: {
        challenge:
          "Superar la monotonía de tarjetas redondeadas convencionales preservando precisión matemática y alto rendimiento.",
        design:
          "Colisión de serif clásico con grotesco condensado sobre una retícula asimétrica expuesta en carbón vegetal y hueso crudo.",
        technical:
          "Construido con React 19, Simplex Noise 3D en React Three Fiber, bucle sincronizado de Lenis y fijación por ScrollTrigger.",
        proves:
          "Capacidad para concebir e implementar experiencias web interactivas singulares sin recurrir a componentes genéricos.",
      },
      complexity: { ui: 5, motion: 5, threeD: 4, backend: 0 },
    },
    {
      slug: "/Valmont",
      category: "Alta Barbería & Club",
      name: "Valmont Barber Club",
      description:
        "Página de aterrizaje de alta conversión para barbería premium y club de suscripción con tema claro/oscuro, simulador de ahorro y reserva en 3 pasos.",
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
        "Canalizar reservas inmediatas de nuevos clientes y fidelización continua mediante suscripciones mensuales al club.",
      interaction:
        "Cambio de tema claro/oscuro, simulador interactivo de planes, agenda en 3 pasos con envío directo a WhatsApp y estado en tiempo real.",
      role: "Desarrollo frontend avant-garde, dirección de arte y arquitectura de conversión",
      proof:
        "Landing page completa con esquema SEO LocalBusiness, Phosphor Icons y diseño responsive.",
      strength: "Diseño premium de alta conversión y suscripción recurrente",
      outcome:
        "Demuestra maestría en articular narrativa de lujo y estética editorial con herramientas prácticas de conversión comercial.",
      caseStudy: {
        challenge:
          "Elevar la percepción de valor de una barbería y convertir clientes habituales en suscriptores recurrentes.",
        design:
          "Tipografía cincelada romana, acentos dorados y obsidiana profunda, estructura por capítulos y fotografía documental cuidada.",
        technical:
          "Construido con React 19, Next.js, Phosphor Icons, variables CSS dinámicas y schema semántico.",
        proves:
          "Capacidad para estructurar e implementar experiencias frontend sofisticadas con alto impacto de negocio.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/LexDossier",
      category: "LegalTech / Operaciones Paralegales",
      name: "Helena Prado • LexDossier",
      description:
        "Portafolio de alto rendimiento y landing page de retainer para operaciones paralegales y societarias, con simulador interactivo y diseño móvil de nivel Awwwards.",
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
        "Convertir socios de bufetes y directores jurídicos en clientes de diligencias urgentes y contratos de retainer mensual.",
      interaction:
        "Simulador interactivo en cabecera, desenmascarado de cláusulas confidenciales, conmutador de tema claro/oscuro y barra de conversión móvil.",
      role: "Desarrollo frontend avant-garde, narrativa jurídica de alto valor y UX de conversión",
      proof:
        "Portafolio forense con casos de estudio auditados, tema dual y schema estructurado para servicios profesionales.",
      strength: "Conversión de servicios jurídicos B2B y diseño vanguardista",
      outcome:
        "Prueba de solvencia para elevar servicios tradicionales a experiencias digitales prémium con altísima tasa de respuesta móvil.",
      caseStudy: {
        challenge:
          "Comunicar precisión quirúrgica en trámites notariales y societarios con un modelo de contratación mensual de alta fidelización.",
        design:
          "Retícula editorial asimétrica de dossiê confidencial, tipografía Fraunces y paleta de azul cobalto sobre carbón judicial.",
        technical:
          "Desarrollado en React 19, interacción fluida en Framer Motion, comparador de costes en tiempo real y optimización táctil móvil.",
        proves:
          "Capacidad integral para crear productos web comerciales memorables con foco en usabilidad para reclutadores y socios.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/PrismCrush",
      category: "Bedazzled / Drop Maximalista",
      name: "PrismCrush",
      description:
        "Drop maximalista de gafas en cromo líquido y joyería con cristales facetados, paralaje de scroll, selector de cristal en vivo, destellos starburst y pase VIP numerado.",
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
        "Demostrar dirección de arte maximalista Bedazzled con tematización de cristales en tiempo real y UX de lanzamiento limitado.",
      interaction:
        "Paralaje de scroll en el producto hero, selector de 4 cristales en vivo, bolsa interactiva y confirmación instantánea de pase VIP.",
      role: "Dirección de arte, creación de assets visuales e ingeniería frontend interactiva",
      proof: "Experiencia completa de drop con fotografía macro autoral, tipografía cromada y ergonomía móvil.",
      strength: "Dirección de arte maximalista Bedazzled y coreografía de scroll",
      outcome:
        "Demuestra versatilidad estética más allá del SaaS minimalista, dominando reflejos especulares, rosa neón y cromo líquido.",
      caseStudy: {
        challenge:
          "Llevar el maximalismo Bedazzled lleno de destellos a una landing rápida, legible y con acabado de campaña comercial.",
        design:
          "Fondo negro profundo con rosa neón, tipografía cromada líquida, destellos de 4 puntas y fotografía macro autoral.",
        technical:
          "Construido con Next.js, transformaciones de scroll en Framer Motion y tematización dinámica por variables CSS.",
        proves:
          "Versatilidad creativa y ejecución técnica de alto impacto visual en escritorio y móvil.",
      },
      complexity: { ui: 5, motion: 5, threeD: 2, backend: 0 },
    },
    {
      slug: "/OddBerry",
      category: "Whimsical / Bebidas Artesanales",
      name: "OddBerry",
      description:
        "Refrescos botánicos artesanales con tipografía pixel sobre fotografía 35mm vintage, pegatinas en stop-motion, mascota con ojos saltones siguiendo el cursor y caja de 6.",
      accent: "#d12040",
      accentDim: "rgba(209,32,64,0.10)",
      accentBorder: "rgba(209,32,64,0.34)",
      accentGlow: "rgba(242,183,5,0.28)",
      tag: "WHIMSICAL",
      dot: "#d12040",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Stop-Motion CSS", "SVG Interactivo", "Nano Banana Assets"],
      capabilities: ["Editorial", "Motion", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Crear una tienda indie artesanal con personalidad excéntrica, humor táctil y cero plantillas genéricas.",
      interaction:
        "Mascota fresa con ojos móviles siguiendo el cursor en pasos secos, mezclador de 3 sabores y constructor de caja de 6 botellas.",
      role: "Dirección de arte, fotografía 35mm autoral e ingeniería frontend stop-motion",
      proof: "Experiencia completa mezclando tipografía pixel Silkscreen con serifa Cormorant Garamond sin sans-serif.",
      strength: "Dirección de arte Whimsical y movimiento stop-motion",
      outcome:
        "Demuestra amplitud creativa para marcas de consumo con gran carisma visual y conversión real.",
      caseStudy: {
        challenge:
          "Llevar el estilo artesanal Whimsical a una landing comercial clara, rápida y memorable.",
        design:
          "Papel crema vintage con rojo frambuesa, azul cobalto gouache, cinta mostaza y fotografía 35mm.",
        technical:
          "Desarrollado en Next.js con ojos SVG reactivos, animaciones CSS steps() y estado en vivo de caja de 6 unidades.",
        proves:
          "Versatilidad creativa y ejecución técnica sobresaliente en escritorio y móvil.",
      },
      complexity: { ui: 5, motion: 5, threeD: 0, backend: 0 },
    },
    {
      slug: "/TemFeira",
      externalUrl: "https://temfeira.app.br",
      category: "Producto en Producción · PWA + Mapa WebGL",
      name: "Tem Feira?",
      description:
        "PWA mobile-first en producción con más de 108 mercados callejeros en Goiânia y Aparecida, filtro en tiempo real de abiertos ahora, mapa vectorial MapLibre GL y backend Cloudflare Workers + D1.",
      accent: "#22C55E",
      accentDim: "rgba(34,197,94,0.12)",
      accentBorder: "rgba(34,197,94,0.40)",
      accentGlow: "rgba(34,197,94,0.32)",
      tag: "EN PRODUCCIÓN",
      dot: "#22C55E",
      extras: [{ label: "Directorio de Ferias", href: "https://temfeira.app.br/feiras/" }],
      technologies: ["React 19", "Vite 6", "MapLibre GL", "Cloudflare Workers", "Cloudflare D1", "Tailwind CSS v4", "PWA"],
      capabilities: ["Live Product", "Product UI", "WebGL", "Motion", "Forms"],
      preview: "glass",
      objective:
        "Responder en segundos qué mercado está abierto cerca del usuario ahora mismo, sin registro y con velocidad de PWA.",
      interaction:
        "Mapa vectorial WebGL con pines de estado en vivo, búsqueda fuzzy, filtros por día/turno, hoja inferior gestual, rutas en Maps/Waze y envío comunitario.",
      role: "Producto, ingeniería full-stack, mapa WebGL MapLibre, branding y SEO local",
      proof: "PWA pública en producción con dominio propio, 108+ ferias geocodificadas, SEO automatizado y triaje en Cloudflare D1.",
      strength: "Producto real en producción con mapas WebGL y backend edge",
      outcome:
        "Demuestra ejecución integral de producto desde datos geográficos e identidad visual hasta despliegue en edge y SEO local.",
      caseStudy: {
        challenge:
          "Convertir horarios municipales dispersos en un mapa instantáneo por estado real y proximidad en móvil.",
        design:
          "Identidad visual de toldo de mercado, indicadores claros de abierto ahora, estilo vectorial limpio y gestos nativos.",
        technical:
          "React 19 + MapLibre GL sobre OpenFreeMap, uFuzzy, Cloudflare Workers + D1 y generación automática de sitemap/JSON-LD.",
        proves:
          "Capacidad real de lanzar aplicaciones web útiles con UI espacial, rendimiento móvil y persistencia en edge.",
      },
      complexity: { ui: 5, motion: 4, threeD: 2, backend: 5 },
    },
    {
      slug: "/Desempata",
      externalUrl: "https://desempata.vercel.app",
      category: "Producto en Producción · Tiempo Real SSE",
      name: "Desempata",
      description:
        "Decisor compartible en producción para grupos sin registro: votación directa, sorteo y eliminación por rondas ('Modo Desempata') sincronizado en vivo mediante SSE y PostgreSQL.",
      accent: "#14B8A6",
      accentDim: "rgba(20,184,166,0.12)",
      accentBorder: "rgba(20,184,166,0.40)",
      accentGlow: "rgba(20,184,166,0.32)",
      tag: "EN PRODUCCIÓN",
      dot: "#14B8A6",
      extras: [],
      technologies: ["React", "Monorepo TypeScript", "Node.js", "Prisma", "Supabase PostgreSQL", "SSE Tiempo Real", "Vitest"],
      capabilities: ["Live Product", "Product UI", "Forms", "Editorial"],
      preview: "blueprint",
      objective:
        "Ayudar a grupos pequeños a decidir en segundos con un enlace compartible, sin cuentas ni encuestas interminables.",
      interaction:
        "Creación sin login con plantillas, cofre local de control, voto anónimo sin duplicados, actualización SSE y eliminación por rondas.",
      role: "Arquitectura full-stack, monorepo TypeScript, backend SSE en tiempo real y UI/UX",
      proof: "Aplicación pública desplegada en Vercel, Render y Supabase PostgreSQL con pruebas automatizadas en Vitest.",
      strength: "Arquitectura full-stack en tiempo real y UX editorial limpia",
      outcome:
        "Demuestra ingeniería de producto de extremo a extremo con validación compartida, sincronización en vivo y UX accesible.",
      caseStudy: {
        challenge:
          "Ofrecer votación en múltiples rondas en tiempo real sin exigir cuentas y evitando votos duplicados.",
        design:
          "Titulares editoriales serif combinados con tarjetas de votación en vivo, feedback claro de eliminación y soporte PT/EN.",
        technical:
          "Monorepo TypeScript (@desempata/web, api, shared, validation) sobre Prisma + PostgreSQL y eventos SSE.",
        proves:
          "Rigor full-stack en producción: monorepo, streams en tiempo real, modelado de datos y diseño de producto.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 5 },
    },
    {
      slug: "/Brasa62",
      category: "Negocios Locales · Smash Burger & Delivery",
      name: "Brasa 62",
      description:
        "Menú digital sin comisión de apps con comanda térmica en vivo en papel kraft, personalizador de smash burgers, QR de mesa y pedido formateado directo a WhatsApp.",
      accent: "#E59E1F",
      accentDim: "rgba(229,158,31,0.12)",
      accentBorder: "rgba(229,158,31,0.40)",
      accentGlow: "rgba(229,158,31,0.32)",
      tag: "NEGOCIO LOCAL",
      dot: "#E59E1F",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Pedido WhatsApp", "Comanda Térmica UI", "Nano Banana Assets"],
      capabilities: ["Local Business", "Product UI", "Forms", "Editorial"],
      preview: "atelier",
      objective:
        "Evitar el 27% de comisión en apps de delivery convirtiendo el enlace de Instagram en un mostrador digital con pedido listo en WhatsApp.",
      interaction:
        "Estado abierto ahora, categorías, personalizador de carne y extras, comanda térmica animada, QR de mesa y vista previa del mensaje de WhatsApp.",
      role: "Dirección de arte, UX de conversión local y desarrollo frontend",
      proof: "Flujo completo de pedidos móviles sin registro y con formato listo para WhatsApp.",
      strength: "Venta directa por WhatsApp y estética de parrilla y comanda",
      outcome:
        "Demuestra cómo el diseño frontend de alto nivel resuelve necesidades comerciales reales de negocios locales.",
      caseStudy: {
        challenge:
          "Diseñar un menú digital rápido en móvil que destaque frente a plantillas genéricas de delivery.",
        design:
          "Superficies carbón de plancha con comanda térmica en papel kraft serrado, Fraunces editorial y precios en JetBrains Mono.",
        technical:
          "Carrito reactivo, cálculo en vivo de variantes y extras, entrega o recogida, QR en SVG y enlace formateado de WhatsApp.",
        proves:
          "Ejecución comercial orientada a conversión inmediata para negocios locales.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/AtelierVeranda",
      category: "Negocios Locales · Estudio de Uñas y Pestañas",
      name: "Atelier Veranda",
      description:
        "Lookbook editorial luminoso para estudio de uñas en gel, pestañas y cejas en paleta Veranda Blue, Lychee, Melon y Cupid Pink — con galería por categoría, paquetes, cupón de primera visita y agenda directa en WhatsApp.",
      accent: "#6BB1AD",
      accentDim: "rgba(107,177,173,0.14)",
      accentBorder: "rgba(107,177,173,0.42)",
      accentGlow: "rgba(230,116,142,0.30)",
      tag: "NEGOCIO LOCAL",
      dot: "#E6748E",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Agenda WhatsApp", "Lookbook Editorial", "Nano Banana Assets"],
      capabilities: ["Local Business", "Editorial", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Convertir el enlace de Instagram de un estudio de belleza en un catálogo editorial que reserva citas directo por WhatsApp.",
      interaction:
        "Tríptico editorial interactivo, galería filtrable, paquetes, cupón 15% OFF en un clic, programa de referidas y agenda de bolsillo.",
      role: "Dirección de arte, paleta a medida, fotografía editorial y desarrollo frontend",
      proof: "Experiencia mobile-first con reservas formateadas listas para WhatsApp.",
      strength: "Lookbook editorial femenino y reserva rápida por WhatsApp",
      outcome:
        "Demuestra versatilidad visual y enfoque comercial para negocios locales de belleza.",
      caseStudy: {
        challenge:
          "Reemplazar enlaces genéricos de biografía por una vitrina fotográfica que convierta visitas en citas reales.",
        design:
          "Combinó Veranda Blue, Sky Cloud, Lychee, Melon y Cupid Pink con Bodoni Moda y precios tabulares destacados.",
        technical:
          "Galería filtrable, cupón dinámico, invitación por WhatsApp para referidas y agenda en cajón con bloqueo de scroll.",
        proves:
          "Alta dirección estética femenina orientada a conversión local inmediata.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/OficinaFreijo",
      category: "Negocios Locales · Carpintería a Medida",
      name: "Oficina Freijó",
      description:
        "Mesa interactiva mobile-first para presupuestos de carpintería a medida: regla de metraje lineal, 4 muestras de MDF, alzado técnico SVG en vivo, obras ejecutadas y envío a WhatsApp.",
      accent: "#C69B6D",
      accentDim: "rgba(198,155,109,0.14)",
      accentBorder: "rgba(198,155,109,0.42)",
      accentGlow: "rgba(140,88,53,0.32)",
      tag: "NEGOCIO LOCAL",
      dot: "#C69B6D",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Simulador de Presupuesto", "Alzado SVG Paramétrico", "Lead WhatsApp"],
      capabilities: ["Local Business", "Product UI", "Forms", "Editorial"],
      preview: "blueprint",
      objective:
        "Calificar leads de alto ticket antes del primer mensaje en WhatsApp permitiendo simular ambiente, metraje y acabado de MDF en segundos.",
      interaction:
        "Simulador en 3 pasos, alzado técnico SVG paramétrico en vivo, portafolio con botón 'Simular similar' y FAQ de objeciones.",
      role: "Dirección de arte, arquitectura CRO y desarrollo frontend",
      proof: "Simulador móvil completo que envía un presupuesto estructurado directo a WhatsApp.",
      strength: "Simulador de alto ticket y estética arquitectónica en madera",
      outcome:
        "Demuestra versatilidad comercial en negocios locales basados en presupuestos a medida.",
      caseStudy: {
        challenge:
          "Evitar consultas vagas ofreciendo un rango transparente inmediato sin fricción de registro.",
        design:
          "Lino mineral (#F4EFE6), nogal oscuro (#241E1A), madera Freijó y cotas verticales rotadas con Instrument Serif + Space Mono.",
        technical:
          "Alzado SVG paramétrico en vivo, cálculo dinámico de rango y enlace formateado para WhatsApp.",
        proves:
          "Ingeniería de conversión práctica para servicios locales de alto valor.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/Navalha62",
      category: "Negocios Locales · Barbería Urbana",
      name: "Navalha 62",
      description:
        "Barbería urbana mobile-first con reserva en 3 toques en el primer pliegue (servicio + barbero + horario → ticket directo a WhatsApp 24h), simulador de club mensual, equipo y mapa.",
      accent: "#1446C8",
      accentDim: "rgba(20,70,200,0.12)",
      accentBorder: "rgba(20,70,200,0.40)",
      accentGlow: "rgba(201,36,46,0.28)",
      tag: "NEGOCIO LOCAL",
      dot: "#1446C8",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Reserva 24h WhatsApp", "Simulador Club", "UI Mecánica"],
      capabilities: ["Local Business", "Product UI", "Forms"],
      preview: "blueprint",
      objective:
        "Permitir que el cliente reserve a las 23h en 20 segundos sin esperar respuesta manual, sumando un simulador claro de membresía mensual.",
      interaction:
        "Franja animada de barbero, reserva en 3 toques, ticket de silla en vivo para WhatsApp y simulador de ahorro mensual.",
      role: "Dirección de arte, arquitectura CRO y desarrollo frontend",
      proof: "Estética clara urbana opuesta al Valmont de lujo, pensada para alto volumen local.",
      strength: "Reserva 24h en 3 toques y simulador de club mensual",
      outcome:
        "Demuestra versatilidad comercial en negocios locales de alta recurrencia.",
      caseStudy: {
        challenge:
          "Eliminar idas y vueltas por chat para reservar corte sin obligar a descargar una app.",
        design:
          "Azulejo cerámico claro (#F7F6F2), azul cobalto (#1446C8), rojo barbero (#C9242E) y Archivo Black.",
        technical:
          "Estado de reserva en 3 pasos, formato listo para WhatsApp, calculadora de ahorro y FAQ nativo.",
        proves:
          "Conversión móvil 9:16 directa para barberías de barrio.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/ClinicaAlvorada",
      category: "Negocios Locales · Odontología Estética",
      name: "Clínica Alvorada",
      description:
        "Clínica dental editorial con slider interactivo Antes/Después en clip-path, tratamientos con 'Para quién es', registro CRO-GO, FAQ (dolor, precio, seguro) y reserva de evaluación por WhatsApp.",
      accent: "#183A37",
      accentDim: "rgba(24,58,55,0.12)",
      accentBorder: "rgba(24,58,55,0.38)",
      accentGlow: "rgba(143,81,43,0.28)",
      tag: "NEGOCIO LOCAL",
      dot: "#8F512B",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Slider Antes/Después", "UX Autoridad CRO", "Evaluación WhatsApp"],
      capabilities: ["Local Business", "Editorial", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Generar autoridad clínica inmediata cuando el paciente busca en Google antes de reservar, con reserva fluida por WhatsApp.",
      interaction:
        "Slider interactivo Antes/Después en clip-path, bloques 'Para quién es', cuerpo clínico con CRO, mapa y FAQ de objeciones.",
      role: "Dirección de arte clínica, arquitectura CRO y desarrollo frontend",
      proof: "Experiencia editorial de alto ticket para clínicas con reserva directa por WhatsApp.",
      strength: "Autoridad clínica y comparador Antes/Después en clip-path",
      outcome:
        "Completa la serie de 5 negocios locales cubriendo salud y alto valor percibido.",
      caseStudy: {
        challenge:
          "Transmitir confianza clínica y reducir el miedo al dentista sin aspecto frío de hospital.",
        design:
          "Porcelana (#F5F7F6), verde salvia profundo (#183A37), hielo (#D7E6E4) y cobre (#8F512B) con Newsreader.",
        technical:
          "Slider táctil en clip-path, FAQ accesible y enlace formateado para WhatsApp.",
        proves:
          "Diseño comercial de alto nivel para clínicas y especialistas.",
      },
      complexity: { ui: 5, motion: 4, threeD: 0, backend: 0 },
    },
    {
      slug: "/AeroWave",
      category: "Y2K / Frutiger Aero OS",
      name: "AeroWave 2000",
      description:
        "Escritorio interactivo AERO.OS 2002 con ventanas translúcidas Aqua arrastrables, Chrome Media Player con sintetizador Web Audio API en vivo, 3 acabados y modo glitch CRT.",
      accent: "#0078ff",
      accentDim: "rgba(0,120,255,0.10)",
      accentBorder: "rgba(76,214,255,0.40)",
      accentGlow: "rgba(76,214,255,0.32)",
      tag: "Y2K AERO",
      dot: "#4cd6ff",
      extras: [],
      technologies: ["Next.js", "Web Audio API", "Tailwind CSS", "OS Interactivo", "Nano Banana Assets"],
      capabilities: ["Motion", "Product UI", "Editorial", "Forms"],
      preview: "glass",
      objective:
        "Romper el formato tradicional de landing page convirtiendo un lanzamiento de hardware 2002 en un escritorio Frutiger Aero vivo.",
      interaction:
        "Ventanas Aqua arrastrables, sintetizador Web Audio con 3 pistas Y2K, ecualizador LCD, CD giratorio y modo glitch CRT.",
      role: "Ingeniería creativa frontend, síntesis Web Audio y dirección de arte Y2K",
      proof: "Escritorio interactivo Y2K con curvas orgánicas glossy, cromo líquido y fotografía editorial 2002.",
      strength: "Interacción original de sistema operativo y estética Frutiger Aero",
      outcome:
        "Demuestra versatilidad estética con curvas glossy, audio procedural en navegador y UX interactiva.",
      caseStudy: {
        challenge:
          "Crear una experiencia de hardware Y2K completamente distinta a una web convencional manteniendo claridad en móvil.",
        design:
          "Cielo cian Frutiger Aero, ventanas Aqua translúcidas, reproductor en cromo líquido y tipografía Orbitron.",
        technical:
          "Síntesis Web Audio API sin archivos externos, arrastre de ventanas con z-index y dock móvil.",
        proves:
          "Capacidad para diseñar paradigmas interactivos propios con acabado sobresaliente.",
      },
      complexity: { ui: 5, motion: 5, threeD: 1, backend: 0 },
    },
    {
      slug: "/NoctisAtelier",
      category: "Dark Gótico / Alta Perfumería",
      name: "NoctisAtelier",
      description:
        "Casa de alta perfumería gótica enmarcada en arcos ojivales de catedral, tipografía blackletter, linterna de claroscuro revelando filigranas ocultas y transiciones puras en clip-path.",
      accent: "#a30f24",
      accentDim: "rgba(163,15,36,0.12)",
      accentBorder: "rgba(230,226,232,0.28)",
      accentGlow: "rgba(163,15,36,0.34)",
      tag: "DARK GÓTICO",
      dot: "#a30f24",
      extras: [],
      technologies: ["Next.js", "Tailwind CSS", "Máscaras Clip-Path", "Linterna Claroscuro", "Nano Banana Assets"],
      capabilities: ["Editorial", "Motion", "Product UI", "Forms"],
      preview: "atelier",
      objective:
        "Entregar un universo de lujo gótico atmosférico con siluetas de catedral, cromo espinoso y carmesí profundo.",
      interaction:
        "Linterna de claroscuro en el cursor, portales en arco ojival sin fades, pirámide olfativa interactiva y sello de cera carmesí.",
      role: "Dirección de arte, fotografía claroscuro e ingeniería frontend atmosférica",
      proof: "Grimorio olfativo completo con UnifrakturMaguntia, EB Garamond y contraste WCAG AAA.",
      strength: "Lujo dark gótico atmosférico y coreografía por máscaras",
      outcome:
        "Demuestra amplitud estética absoluta en tipografía gótica, iluminación dramática y narrativa de lujo.",
      caseStudy: {
        challenge:
          "Crear una estética dark gótica dramática con legibilidad impecable sin caer en clichés oscuros de SaaS.",
        design:
          "Obsidiana con plata antigua, carmesí profundo, arcos ojivales y fotografía claroscuro autoral.",
        technical:
          "Next.js con linterna rAF sin re-renders y transiciones exclusivas en clip-path.",
        proves:
          "Dirección de arte de lujo y ejecución técnica sobresaliente.",
      },
      complexity: { ui: 5, motion: 5, threeD: 0, backend: 0 },
    },
  ],
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}

export function getLocalizedProfile(locale: Locale): ProfileData {
  return LOCALIZED_PROFILES[locale] ?? LOCALIZED_PROFILES.en;
}

const CURATED_PROJECT_ORDER = [
  "/TemFeira",
  "/Desempata",
  "/ClinicaAlvorada",
  "/Navalha62",
  "/OficinaFreijo",
  "/AtelierVeranda",
  "/Brasa62",
  "/AeroWave",
  "/NoctisAtelier",
  "/PrismCrush",
  "/OddBerry",
  "/Densify",
  "/Nexa",
  "/AvantGarde",
  "/Valmont",
  "/LexDossier",
  "/SpectralCore",
  "/CinematicInkConcrete",
  "/DraftedObsidian",
  "/SculptedSilence",
] as const;

export function getLocalizedProjects(locale: Locale): ProjectData[] {
  const list = LOCALIZED_PROJECTS[locale] ?? LOCALIZED_PROJECTS.en;
  const bySlug = new Map(list.map((project) => [project.slug, project]));
  return CURATED_PROJECT_ORDER.map((slug) => bySlug.get(slug)).filter(
    (project): project is ProjectData => Boolean(project)
  );
}
