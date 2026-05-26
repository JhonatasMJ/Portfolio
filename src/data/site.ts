export const site = {
  name: "Jhonatas",
  role: "Desenvolvedor Front-end & UI/UX",
  education: "Graduando em Sistemas para Internet",
  tagline: "Desenvolvedor front-end · UI/UX · Apps · Sites · Automações",
  email: "contato@seudominio.com",
  location: "Brasil · Remoto",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    behance: "https://behance.net",
  },
} as const;

export const about = {
  title: "Quem sou eu.",
  paragraphs: [
    "Sou Jhonatas, desenvolvedor front-end com olhar de UI/UX. Construo apps, sites e automações com foco em performance, estética e experiência do usuário.",
    "Estou graduando em Sistemas para Internet — o que me dá base sólida em arquitetura, integrações e boas práticas de desenvolvimento web.",
    "Do wireframe ao deploy, cuido de cada detalhe: tipografia, motion, responsividade e código limpo. Meu objetivo é entregar produtos digitais que transmitam confiança e convertem.",
  ],
  focus: [
    "Desenvolvimento front-end",
    "UI/UX Design",
    "Apps & Sites",
    "Automações",
  ],
} as const;

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Serviços", href: "#servicos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
] as const;

export const heroLines = {
  pre: "Para quem está",
  highlight: "CANSADO DO MESMO",
  post: "padrão visual",
} as const;

export const heroStats = [
  { value: "Front-end", label: "React · TypeScript" },
  { value: "UI/UX", label: "Figma · Design systems" },
  { value: "Remoto", label: "Brasil · Freelance" },
] as const;

export const heroDisplay = {
  nameLine: "JHONATAS",
  roleLeft: "FRONT-END",
  roleRight: "UI · UX",
  intro:
    "Olá! Sou desenvolvedor front-end e designer UI/UX — crio interfaces e produtos digitais com foco em performance e conversão.",
} as const;

/** Links centrais da navbar (estilo editorial). */
export const headerNavLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const;

export type ProjectType = "web" | "mobile" | "ui-ux" | "automation";

export const projectTypeLabels: Record<ProjectType, string> = {
  web: "Web",
  mobile: "Mobile",
  "ui-ux": "UI/UX",
  automation: "Automação",
};

export type Project = {
  id: string;
  title: string;
  description: string;
  type: ProjectType;
  /** Linha superior estilo “CASE STUDY / …” */
  caseLine: string;
  tags: readonly string[];
  image: string;
  gallery: string[];
  result: string;
  /** Cor de fundo do painel visual (hex), estilo mockup sobre cor sólida */
  visualBg?: string;
};

export const projects: Project[] = [
  {
    id: "dashboard",
    title: "Dashboard Analytics",
    caseLine: "CASE STUDY · SAAS · B2B",
    tags: ["PRODUCT UI", "DATA VIZ"],
    description:
      "Painel SaaS com métricas em tempo real, filtros avançados e visualização de dados para decisões rápidas.",
    type: "web",
    visualBg: "#1e3a5f",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1400&h=900&fit=crop&q=80",
    ],
    result: "+35% retenção de usuários",
  },
  {
    id: "ecommerce",
    title: "E-commerce Premium",
    caseLine: "CASE STUDY · E-COMMERCE · RETAIL",
    tags: ["CHECKOUT", "MOBILE-FIRST"],
    description:
      "Loja virtual com checkout otimizado, animações GSAP e experiência mobile-first focada em conversão.",
    type: "web",
    visualBg: "#0f766e",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1472851294608-062e8248fe5f?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400&h=900&fit=crop&q=80",
    ],
    result: "Checkout 2× mais rápido",
  },
  {
    id: "agendamento",
    title: "Dr. Davi Rodrigues",
    caseLine: "CASE STUDY · PERSONAL BRAND · BA",
    tags: ["BRAND IDENTITY", "PREMIUM WEB"],
    description:
      "Site para psiquiatra e nutricionista com foco em autoridade e agendamento de consultas sem fricção.",
    type: "web",
    visualBg: "#1d4ed8",
    image: "/mockups/case-reference.png",
    gallery: [
      "/mockups/case-reference.png",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555421689-d68471c7b08c?w=1400&h=900&fit=crop&q=80",
    ],
    result: "+30% em marcações de consulta",
  },
  {
    id: "landing",
    title: "Landing B2B",
    caseLine: "CASE STUDY · INSTITUCIONAL · GSAP",
    tags: ["LANDING", "PERFORMANCE"],
    description:
      "Landing institucional com scroll cinematográfico, SEO técnico e Core Web Vitals no verde.",
    type: "web",
    visualBg: "#164e63",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&h=900&fit=crop&q=80",
    ],
    result: "LCP abaixo de 1.2s",
  },
  {
    id: "design-system",
    title: "Design System",
    caseLine: "CASE STUDY · DESIGN OPS · UI",
    tags: ["FIGMA", "TOKENS"],
    description:
      "Sistema visual completo no Figma com tokens, componentes e documentação para o time de produto.",
    type: "ui-ux",
    visualBg: "#4c1d95",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1400&h=900&fit=crop&q=80",
    ],
    result: "−60% tempo de handoff",
  },
  {
    id: "crm",
    title: "Automação CRM",
    caseLine: "CASE STUDY · INTEGRAÇÃO · NODE",
    tags: ["WORKFLOWS", "API"],
    description:
      "Fluxos que conectam formulários, planilhas e CRM — eliminando tarefas manuais repetitivas.",
    type: "automation",
    visualBg: "#0c4a6e",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&h=900&fit=crop&q=80",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&h=900&fit=crop&q=80",
    ],
    result: "12h/semana economizadas",
  },
];

export const services = [
  {
    title: "Aplicativos & Web Apps",
    description:
      "Interfaces responsivas, arquitetura escalável e integrações com APIs — do protótipo ao deploy.",
    tags: ["React", "TypeScript", "Mobile-first"],
    icon: "📱",
  },
  {
    title: "Sites & Landing Pages",
    description:
      "Páginas de alta conversão com animação fluida, SEO técnico e carregamento extremo.",
    tags: ["GSAP", "Vite", "Core Web Vitals"],
    icon: "🌐",
  },
  {
    title: "UI/UX Design",
    description:
      "Sistemas visuais, fluxos de usuário e design systems que comunicam antes do primeiro clique.",
    tags: ["Figma", "Design System", "Prototipagem"],
    icon: "✦",
  },
  {
    title: "Automações",
    description:
      "Scripts, integrações e fluxos que eliminam trabalho repetitivo e conectam suas ferramentas.",
    tags: ["Node", "APIs", "Workflows"],
    icon: "⚡",
  },
] as const;

export const differentials = [
  {
    title: "Código que não trava",
    text: "Performance real: bundle enxuto, lazy loading e animações em GPU.",
  },
  {
    title: "Design + Dev na mesma mão",
    text: "Sem telefone quebrado entre Figma e implementação — pixel perfect de verdade.",
  },
  {
    title: "Experiência que converte",
    text: "Cada scroll, microinteração e CTA pensados para guiar o usuário.",
  },
  {
    title: "Automação inteligente",
    text: "Processos repetitivos viram fluxos — você foca no que importa.",
  },
] as const;

export const faq = [
  {
    q: "O que você entrega exatamente?",
    a: "Sites, aplicativos web, landing pages, design de interface e automações sob medida — do diagnóstico à entrega em produção.",
  },
  {
    q: "Você faz só design ou também desenvolve?",
    a: "Os dois. Sou desenvolvedor front-end e designer UI/UX, então o projeto nasce alinhado do wireframe ao código.",
  },
  {
    q: "Quanto tempo leva um projeto?",
    a: "Landing pages: 2–4 semanas. Apps e sites completos: 4–8 semanas, em ciclos ágeis com entregas parciais.",
  },
  {
    q: "As animações prejudicam performance?",
    a: "Não quando feitas certo. Uso GSAP com transforms, ScrollTrigger otimizado e respeito a prefers-reduced-motion.",
  },
  {
    q: "O código fica comigo?",
    a: "Sempre. Repositório, domínio e hospedagem nos seus accounts — sem amarras.",
  },
] as const;

export const stackLogos = [
  "React",
  "TypeScript",
  "Next.js",
  "Vite",
  "Tailwind",
  "GSAP",
  "Figma",
  "Node.js",
  "React Native",
  "Framer Motion",
] as const;
