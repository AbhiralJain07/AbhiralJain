export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

export interface ResumeHighlight {
  label: string;
  value: string;
}

export const SITE_CONFIG = {
  name: "Abhiral Jain",
  brand: "Abhiral",
  role: "Full-Stack & ML Developer",
  url: "https://abhiral-jain.vercel.app",
  location: "Bhopal, MP, India",
  shortLocation: "Bhopal, India",
  timeZone: "Asia/Kolkata",
  email: "jainabhiral7@gmail.com",
  phoneDisplay: "+91 9109928655",
  phoneHref: "tel:+919109928655",
  github: {
    url: "https://github.com/AbhiralJain07",
    handle: "@AbhiralJain07",
    shortUrl: "github.com/AbhiralJain07",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/jainabhiral/",
    handle: "in/jainabhiral",
    shortUrl: "linkedin.com/in/jainabhiral",
  },
  resume: {
    path: "/Abhiral_Jain_Resume.pdf",
    filename: "Abhiral_Jain_Resume.pdf",
    editionLabel: "Full-Stack & ML Developer • Latest Edition",
    summary:
      "B.Tech CSE (AI & ML) student building full-stack web apps, multi-tenant APIs, n8n automation workflows, and applied machine learning projects.",
  },
  education: {
    institution: "VIT Bhopal University",
    degree: "B.Tech CSE (AI & ML)",
    period: "Sept 2024–2028",
  },
  currentAffiliation: {
    role: "President",
    previousRole: "Research Team Lead",
    organization: "EvolVIT",
    badge: "President • EvolVIT",
  },
  availability: {
    open: "Open to SDE & ML roles",
    busy: "In build mode",
    heroOpen: "Open to SDE & ML\ninternship / placement roles.",
    heroBusy: "Currently focused\non coursework & builds.",
  },
  hero: {
    subtitle:
      "B.Tech CSE (AI & ML) student building full-stack web apps,\nAPI automation workflows, and applied machine learning projects.",
    badgeText: "FULL-STACK DEV • APPLIED ML —",
    leftCardTitle: "Applied ML\n& Risk Models.",
    leftCardBody: "Gradient boosting &\ninteractive demos.",
    rightCardTitle: "EvolVIT\nPresident.",
    rightCardBody: "Strategic direction,\nevents & collaborations.",
    bottomRightText: "Clear systems.\nPractical code.",
  },
  portrait: {
    full: "/projects/abhiral-orbit.jpg",
    cutout: "/projects/abhiral-orbit-cutout.png",
    fieldView: "/about/me.png",
  },
  metaDescription:
    "Portfolio of Abhiral Jain — B.Tech CSE (AI & ML) student at VIT Bhopal, President at EvolVIT, and full-stack/ML developer building web apps, API automation, and applied ML projects.",
  keywords: [
    "Abhiral Jain",
    "Full-Stack Developer",
    "ML Developer",
    "VIT Bhopal",
    "Next.js",
    "TypeScript",
    "EvolVIT",
    "Atithi VMS",
    "CrashRisk",
    "ITSM",
  ],
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/#top", sectionId: "top" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const FOOTER_INDEX_LINKS: { label: string; href: string }[] = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
];

export const PLATFORM_LINKS = [
  {
    label: "LinkedIn",
    meta: SITE_CONFIG.linkedin.handle,
    href: SITE_CONFIG.linkedin.url,
    external: true,
  },
  {
    label: "GitHub",
    meta: SITE_CONFIG.github.handle,
    href: SITE_CONFIG.github.url,
    external: true,
  },
  {
    label: "Resume",
    meta: SITE_CONFIG.resume.filename,
    href: SITE_CONFIG.resume.path,
    external: true,
  },
] as const;

export const RESUME_HIGHLIGHTS: ResumeHighlight[] = [
  {
    label: "Education",
    value: `${SITE_CONFIG.education.institution} — ${SITE_CONFIG.education.degree}, ${SITE_CONFIG.education.period}`,
  },
  {
    label: "Experience",
    value:
      "EvolVIT (President; prev. Research Team Lead), WeWin Engineering (Software Development Intern), DataTrack (Full Stack Intern)",
  },
  {
    label: "Key Projects",
    value:
      "Atithi (Multi-Tenant VMS & Biometrics), CrashRisk (Aviation Risk ML App), ITSM (Service Management Platform)",
  },
  {
    label: "Leadership",
    value:
      "Leading EvolVIT's strategic direction, team operations, technical events, and industry collaborations",
  },
];
