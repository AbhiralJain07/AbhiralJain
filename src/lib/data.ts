export interface ArchitectureNode {
  name: string;
  role: string;
  tech: string;
  details: string;
  badge?: string;
}

export interface KeyDecision {
  decision: string;
  choice: string;
  alternatives: string;
  tradeoff: string;
  rationale: string;
}

export interface CaseStudyMetric {
  metric: string;
  label: string;
  detail: string;
}

export interface RetrospectivePoint {
  title: string;
  description: string;
}

export interface CaseStudy {
  problem: string;
  architecture_overview: string;
  architecture_nodes: ArchitectureNode[];
  architecture_flow: string[];
  key_decisions: KeyDecision[];
  results: CaseStudyMetric[];
  retrospective: RetrospectivePoint[];
}

export interface Project {
  id: string;
  title: string;
  category?: string;
  description: string;
  long_description: string;
  technologies: string[];
  image_url: string;
  project_url: string;
  github_url: string;
  sort_order: number;
  created_at?: string;
  metrics?: string;
  case_study?: CaseStudy;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: "Research & Lead" | "Internship" | "Leadership & Community";
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Profile {
  id?: string;
  bio_text: string;
  availability_status: boolean;
  updated_at?: string;
}

// Verified Portfolio Projects (Frontend Static Data)
export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Atithi — Multi-Tenant Visitor Management",
    category: "Full-Stack & Security",
    description:
      "DPDP Act 2023 compliant multi-tenant VMS featuring JWT authentication and self-hosted facial recognition.",
    long_description:
      "Architected an enterprise-ready, multi-tenant Visitor Management System (VMS) with JWT authentication and a 6-tier Role-Based Access Control (RBAC) hierarchy ranging from Super Admin to Security, built to comply with India's Digital Personal Data Protection (DPDP) Act 2023. Engineered a self-hosted facial recognition microservice (Python/Flask/InsightFace) for zero-cloud biometric check-in and blacklist detection, integrated with a real-time Telegram Bot for instant host approvals to eliminate costly SMS gateway overhead. Hardened with sliding-window rate limiting, immutable audit logging, and dynamic 5-language localization.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "React",
      "TypeScript",
      "Python",
      "Flask",
      "InsightFace",
      "Telegram Bot API",
    ],
    image_url: "atithi",
    project_url: "https://visitor-management-system-ochre.vercel.app",
    github_url: "https://github.com/AbhiralJain07/visitor-management-system",
    metrics: "DPDP 2023 Compliant • 6-Tier RBAC • 0 External API Costs",
    sort_order: 0,
    created_at: new Date(2026, 5, 1).toISOString(),
    case_study: {
      problem:
        "Modern corporate parks and co-working facilities handle hundreds of daily visitor entries using manual paper logs or expensive per-user SaaS products. Paper logbooks introduce severe privacy violations under India's DPDP Act 2023 (unprotected personal phone numbers and identity documents visible to any bystander). Meanwhile, commercial visitor SaaS tools charge recurring subscription fees per kiosk and rely on third-party cloud face recognition (AWS Rekognition) that transfers sensitive biometric images overseas.",
      architecture_overview:
        "Atithi decouples the user-facing web tier, the core multi-tenant business logic API, and the heavy biometric computation into an isolated microservices architecture. Biometric face embeddings (512-dimensional vector arrays) are generated self-hosted and never leave the premise network.",
      architecture_nodes: [
        {
          name: "Client Portal & Kiosk PWA",
          role: "Frontend User Interface",
          tech: "React 18, TypeScript, Tailwind CSS",
          details: "Self-check-in tablet kiosk interface, visitor pass generation, 5-language i18n support.",
          badge: "Port 3000",
        },
        {
          name: "Core Business Gateway",
          role: "Multi-Tenant API & Security",
          tech: "Node.js, Express, JWT, Helmet",
          details: "6-tier RBAC authorization, tenant data isolation middleware, rate limiting, and encrypted audit trail.",
          badge: "REST / HTTP",
        },
        {
          name: "Biometric AI Microservice",
          role: "Face Recognition & Blacklist",
          tech: "Python, Flask, InsightFace, OpenCV",
          details: "Self-hosted ArcFace deep learning pipeline producing 512-d normalized face embeddings with cosine similarity matching in <180ms.",
          badge: "Internal Microservice",
        },
        {
          name: "Approval Telegram Webhook",
          role: "Host Push Notifications",
          tech: "Telegram Bot API, Long Polling / Webhook",
          details: "Sends rich photo cards to meeting hosts with inline [Approve] / [Reject] buttons, bypassing SMS API recurring expenses.",
          badge: "Zero-Cost Integration",
        },
        {
          name: "Database Cluster",
          role: "Isolated Tenant Storage",
          tech: "MongoDB Atlas, Mongoose Indexes",
          details: "Tenant-scoped collections with TTL auto-expiry on visitor biometric logs ensuring DPDP statutory retention compliance.",
          badge: "Encrypted Storage",
        },
      ],
      architecture_flow: [
        "1. Visitor steps up to Kiosk PWA → Captures check-in photo and selects meeting host.",
        "2. Node.js API Gateway verifies tenant credentials and forwards image to self-hosted Python microservice.",
        "3. InsightFace computes 512-d embedding, cross-matches against campus blacklist in <180ms.",
        "4. Telegram Bot worker dispatches interactive notification with inline approval buttons to host's phone.",
        "5. Host clicks 'Approve' → Kiosk issues digital QR visitor pass; encrypted audit record saved to MongoDB.",
      ],
      key_decisions: [
        {
          decision: "Self-Hosted InsightFace vs. AWS Rekognition",
          choice: "Self-hosted Python/Flask InsightFace container",
          alternatives: "AWS Rekognition, Azure Face API",
          tradeoff: "Requires local server GPU/CPU allocation instead of serverless API calls.",
          rationale: "DPDP Act 2023 mandates strict biometric data sovereignty. Self-hosting eliminated recurring $0.001/call API fees and kept embeddings entirely on-premise.",
        },
        {
          decision: "Telegram Bot Approval vs. Twilio SMS Gateway",
          choice: "Telegram Bot Webhook notifications",
          alternatives: "Twilio SMS, WhatsApp Business API",
          tradeoff: "Requires hosts to have Telegram installed.",
          rationale: "Eliminated $0.05/SMS delivery fees and provided richer interactive approval cards with visitor photos, which SMS cannot deliver.",
        },
        {
          decision: "6-Tier RBAC Architecture",
          choice: "Granular role middleware (SuperAdmin, OrgAdmin, Host, Security, Receptionist, Visitor)",
          alternatives: "Flat Admin vs User model",
          tradeoff: "More complex authorization middleware and testing permutations.",
          rationale: "Corporate multi-tenant setups require strict division between front-desk receptionists who register guests and security guards who inspect bags.",
        },
      ],
      results: [
        {
          metric: "DPDP 2023",
          label: "Full Statutory Compliance",
          detail: "Configurable TTL auto-pruning of visitor biometrics and zero overseas data transfer.",
        },
        {
          metric: "$0 / Month",
          label: "Recurring API Costs",
          detail: "Zero external cloud AI or SMS gateway costs achieved via self-hosted ArcFace and Telegram bot.",
        },
        {
          metric: "< 180ms",
          label: "Biometric Matching Latency",
          detail: "Sub-200ms cosine similarity matching on local CPU across 1,000+ enrolled employee vectors.",
        },
        {
          metric: "6 Tiers",
          label: "Granular RBAC",
          detail: "Isolated role permissions preventing lateral privilege escalation across organizations.",
        },
      ],
      retrospective: [
        {
          title: "Migrate Face Embeddings to Vector Database (Qdrant/Milvus)",
          description: "Currently, cosine similarity runs in-memory with NumPy. As campus directories exceed 50,000 enrolled faces, migrating to a dedicated vector index like Qdrant will keep search complexity at O(log N).",
        },
        {
          title: "WebRTC Offline Check-In Queue",
          description: "Implement local IndexedDB offline storage for front-desk tablets so visitor intake continues smoothly during transient internet drops, syncing to the server upon reconnection.",
        },
      ],
    },
  },
  {
    id: "project-2",
    title: "CrashRisk — Aviation Safety Intelligence",
    category: "Machine Learning & AI",
    description:
      "Predictive flight safety platform using Gradient Boosting Classifier with sub-200ms inference.",
    long_description:
      "Built a full-stack Machine Learning application classifying flight scenarios into 4 distinct risk tiers (Low, Moderate, High, Critical). Deployed on Render with sub-200ms inference times using an ensemble Gradient Boosting Classifier trained on historical incident datasets from ASN, NTSB, and BAAA. Engineered an interactive live Risk Simulator with 11 cross-domain parameters that maps non-obvious factor interactions (such as how high pilot flight experience can outweigh severe weather conditions, or how maintenance deferral exponentially multiplies with airframe age).",
    technologies: [
      "Python",
      "Gradient Boosting",
      "Scikit-Learn",
      "NumPy",
      "Pandas",
      "Flask",
      "React",
      "TypeScript",
    ],
    image_url: "crashrisk",
    project_url: "https://crashrisk.onrender.com",
    github_url: "https://github.com/AbhiralJain07/CrashRisk",
    metrics: "< 200ms Inference • 11 Risk Parameters • 4 Tiers",
    sort_order: 1,
    created_at: new Date(2025, 8, 1).toISOString(),
    case_study: {
      problem:
        "Commercial and general aviation risk assessment has historically relied on static checklist protocols and post-incident investigation rather than real-time multivariate predictive modeling. Standard risk evaluation tools treat factors in isolation (e.g., weather severity alone or pilot hours alone), failing to model dangerous compounding nonlinear interactions — such as a 25-year-old airframe operating on deferred maintenance combined with a nighttime winter approach.",
      architecture_overview:
        "CrashRisk ingests 11 cross-domain parameters across aircraft integrity, crew recency, meteorological conditions, and airport complexity. The inputs are standardized, enriched with polynomial interaction terms, and evaluated against a pre-trained Gradient Boosting ensemble pipeline returning class probabilities and top feature contributions in sub-200ms.",
      architecture_nodes: [
        {
          name: "Interactive Risk Simulator PWA",
          role: "Frontend Client",
          tech: "React, TypeScript, CSS Variables",
          details: "Real-time parameter sliders, scenario preset injectors, dynamic SVG probability bars, and feature contribution telemetry.",
          badge: "Browser Client",
        },
        {
          name: "Inference Microservice API",
          role: "Inference Engine & Serialization",
          tech: "Python, Flask, Joblib, Gunicorn",
          details: "Stateless REST endpoint on Render PaaS exposing /predict with CORS validation and request input boundary clamps.",
          badge: "Flask REST API",
        },
        {
          name: "Gradient Boosting Classifier",
          role: "Trained ML Model",
          tech: "Scikit-Learn, 300 Estimators, Depth-5",
          details: "Ensemble decision tree model trained on 10,000 synthetic & historical aviation records, reaching 83.15% test accuracy.",
          badge: "Sub-200ms Engine",
        },
        {
          name: "Explainability Pipeline",
          role: "Feature Attribution",
          tech: "Tree Explainer / SHAP heuristics",
          details: "Computes relative feature contribution scores so flight operators see exactly what factors elevated the risk tier.",
          badge: "Explainable AI",
        },
      ],
      architecture_flow: [
        "1. Dispatcher adjusts 11 flight parameters (pilot recency, weather score, airport complexity, airframe age).",
        "2. Client debounces and sends JSON payload to Flask /predict endpoint.",
        "3. Model applies logarithmic pilot-hour scaling and computes interaction terms.",
        "4. 300 boosted trees evaluate feature splits and output 4-class softmax probability vector.",
        "5. Response returns predicted Tier (Low, Moderate, High, Critical), probability distribution, top contributing factors, and inference latency.",
      ],
      key_decisions: [
        {
          decision: "Gradient Boosting vs. Deep Neural Network (MLP)",
          choice: "Gradient Boosting (300 Trees, Depth-5)",
          alternatives: "Multi-Layer Perceptron (PyTorch), Random Forest",
          tradeoff: "Cannot learn unstructured spatial features, but excel on tabular structured data.",
          rationale: "Tabular aviation parameters exhibit sharp step-function thresholds (e.g. visibility < 3 miles exponentially spikes incident probability). Tree-based boosting reliably outperforms deep learning on tabular data while keeping inference latency under 15ms on lightweight CPU instances.",
        },
        {
          decision: "Logarithmic Scaling for Pilot Experience",
          choice: "log10(pilot_hours) feature transformation",
          alternatives: "Linear raw hours",
          tradeoff: "Slightly extra preprocessing step.",
          rationale: "The difference between 200 hours and 1,500 hours is monumental for safety; the difference between 18,000 hours and 19,300 hours has diminishing marginal impact.",
        },
        {
          decision: "4-Tier Actionable Classification vs. Binary Crash Output",
          choice: "4 actionable tiers (Low, Moderate, High, Critical)",
          alternatives: "Binary (Crash / No Crash)",
          tradeoff: "Requires multiclass cross-entropy optimization.",
          rationale: "Binary crash predictions are unhelpful to dispatchers. A 4-tier model maps directly to airline operational action protocols (standard vs. enhanced briefing vs. reroute vs. cancellation).",
        },
      ],
      results: [
        {
          metric: "83.15%",
          label: "Test Accuracy",
          detail: "Rigorous 80/20 train/test split across 10,000 multi-domain aviation scenarios.",
        },
        {
          metric: "< 200ms",
          label: "Inference Latency",
          detail: "Fast serverless evaluation enabling live slider scrubbing without UI freezing.",
        },
        {
          metric: "11 Features",
          label: "Cross-Domain Drivers",
          detail: "Captures pilot recency, meteorological visibility, turbulence, and airport indices simultaneously.",
        },
        {
          metric: "100%",
          label: "Explainable Outputs",
          detail: "Every prediction outputs top contributing factors with exact percentage weights.",
        },
      ],
      retrospective: [
        {
          title: "Container Pre-Warming / Edge Runtime",
          description: "Render's free tier spins down after inactivity causing cold-start delay. Converting the model to ONNX runtime to execute directly at the edge (Cloudflare Workers or Vercel Edge) will deliver instant global zero-cold-start inference.",
        },
        {
          title: "METAR / TAF Live Airport Weather Integration",
          description: "Allow dispatchers to enter ICAO airport codes (e.g., KJFK, EGLL) to auto-populate weather, visibility, and turbulence sliders from live aviation weather APIs.",
        },
      ],
    },
  },
  {
    id: "project-3",
    title: "ITSM — Enterprise IT Service Management Platform",
    category: "Full-Stack & Security",
    description:
      "Enterprise IT service management system with realm-based multi-tenancy, RBAC, automated SLA tracking, and real-time incident analytics.",
    long_description:
      "Architected a scalable, production-grade IT Service Management (ITSM) system built with ASP.NET Core Web API and Next.js App Router. Features realm-based tenant isolation, secure JWT authentication with HttpOnly cookies, 3-tier Role-Based Access Control (Admin, Agent, User), and an automated C# Background Automation Worker for real-time SLA target monitoring and breach tracking. Includes Recharts analytics dashboards for incident volume statistics, daily closure rates, and live system latency telemetry.",
    technologies: [
      "Next.js",
      "ASP.NET Core",
      "TypeScript",
      "C#",
      "Entity Framework Core",
      "PostgreSQL",
      "JWT Auth",
      "Tailwind CSS",
      "Recharts",
    ],
    image_url: "itsm",
    project_url: "https://github.com/AbhiralJain07/ITSM",
    github_url: "https://github.com/AbhiralJain07/ITSM",
    metrics: "Realm-Based Multi-Tenancy • 3-Tier RBAC • C# SLA Worker",
    sort_order: 2,
    created_at: new Date(2025, 11, 1).toISOString(),
    case_study: {
      problem:
        "Large enterprise organizations manage hundreds of daily IT infrastructure incidents, hardware provisioning requests, and ticket escalations across distinct corporate departments or subsidiary companies. Traditional off-the-shelf ticketing systems either lack strict multi-tenant realm isolation (risking cross-department data leaks) or lack automated background engines that track Service Level Agreement (SLA) deadlines in real time before penalties occur.",
      architecture_overview:
        "ITSM implements a clean architectural split between a high-performance Next.js 14 client interface and an ASP.NET Core Web API backend. Tenant isolation is enforced at the database querying layer via custom Entity Framework Core global query filters tied to the authenticated user's realm claim.",
      architecture_nodes: [
        {
          name: "Next.js App Router Client",
          role: "Frontend Incident Workspace",
          tech: "Next.js 14, TypeScript, Tailwind CSS",
          details: "Ticket queue kanban boards, live SLA countdown clocks, and interactive Recharts incident velocity dashboards.",
          badge: "Port 3000",
        },
        {
          name: "ASP.NET Core Web API",
          role: "Enterprise Backend Core",
          tech: "C#, .NET 8, ASP.NET Core, MediatR",
          details: "Clean architecture CQRS handlers, JWT token issuance with secure HttpOnly cookies, and tenant realm resolution middleware.",
          badge: "REST / HTTPS",
        },
        {
          name: "C# Background SLA Worker",
          role: "Automated SLA Monitor",
          tech: "IHostedService, BackgroundService, C#",
          details: "Continuous scheduled worker evaluating ticket creation timestamps against priority matrices (P1=1h, P2=4h, P3=24h) and triggering auto-escalations upon breach.",
          badge: "Autonomous Service",
        },
        {
          name: "PostgreSQL Database Layer",
          role: "Relational Persistence",
          tech: "PostgreSQL, EF Core Migrations",
          details: "Realm-partitioned tables with foreign key constraints, index-optimized ticket search, and full audit timestamping.",
          badge: "ACID Relational",
        },
      ],
      architecture_flow: [
        "1. Employee logs in via corporate realm → Backend verifies credentials and issues HttpOnly JWT with tenant claim.",
        "2. User files incident ticket (e.g. 'VPN Gateway Degradation - P1 Critical').",
        "3. EF Core automatically stamps ticket with authenticated TenantId and assigns SLA deadline based on urgency matrix.",
        "4. C# Background Worker periodically queries active unassigned tickets, evaluates SLA countdowns, and sends alert notifications.",
        "5. Support agents resolve incident; telemetry dashboard recalculates mean time to resolution (MTTR) via Recharts analytics.",
      ],
      key_decisions: [
        {
          decision: "Realm-Based Shared Database with Query Filters vs. Database-Per-Tenant",
          choice: "Shared database with EF Core Global Query Filters",
          alternatives: "Database-per-tenant, Schema-per-tenant",
          tradeoff: "Must ensure global query filters cannot be inadvertently bypassed.",
          rationale: "Database-per-tenant adds significant infrastructure maintenance and migration friction for small/medium enterprise realms. EF Core's HasQueryFilter automatically injects 'WHERE RealmId = @CurrentRealm' into every SQL query at compile/runtime, guaranteeing tenant security without multi-DB overhead.",
        },
        {
          decision: "HttpOnly Secure Cookie JWT vs. LocalStorage Tokens",
          choice: "HttpOnly, SameSite=Strict cookies",
          alternatives: "Browser LocalStorage / SessionStorage",
          tradeoff: "Requires CSRF token defense and careful cross-origin cookie configuration.",
          rationale: "Storing authorization tokens in LocalStorage makes enterprise sessions vulnerable to Cross-Site Scripting (XSS). HttpOnly cookies prevent JavaScript execution from reading the token.",
        },
        {
          decision: "Dedicated C# BackgroundService for SLA Monitoring",
          choice: ".NET Hosted BackgroundService worker",
          alternatives: "Database Cron triggers, Celery / External queue",
          tradeoff: "Runs within the same web host process.",
          rationale: "Kept the architecture self-contained without needing external Redis/RabbitMQ infrastructure during initial deployment, while leveraging .NET's high-efficiency async thread pool.",
        },
      ],
      results: [
        {
          metric: "100%",
          label: "Tenant Realm Isolation",
          detail: "Zero cross-realm data leak vulnerability via EF Core Global Query Filters.",
        },
        {
          metric: "Automated",
          label: "SLA Breach Tracking",
          detail: "Real-time background worker calculating priority countdowns and auto-flagging impending breaches.",
        },
        {
          metric: "HttpOnly",
          label: "XSS-Immune Auth",
          detail: "Enterprise-grade cookie session storage safeguarding sensitive corporate tickets.",
        },
        {
          metric: "Real-Time",
          label: "Incident Analytics",
          detail: "Recharts dashboards visualizing daily closure rates, open queues, and team velocity.",
        },
      ],
      retrospective: [
        {
          title: "SignalR Real-Time WebSocket Notifications",
          description: "Upgrade the ticket queue from client-side polling to ASP.NET Core SignalR WebSockets so agents see incoming critical P1 tickets instantaneously without manual page refreshes.",
        },
        {
          title: "AI Ticket Auto-Classification & Routing",
          description: "Implement a lightweight NLP classification worker that reads ticket description text and automatically assigns category, priority, and appropriate engineering team queue upon creation.",
        },
      ],
    },
  },
];

// Verified Work & Leadership Experience
export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Lead Researcher & Development Lead",
    organization: "EvolVIT",
    period: "Aug 2024 — Present",
    location: "VIT Bhopal University",
    type: "Research & Lead",
    description:
      "Leading engineering research, developer teams building scalable microservices, and automated backend event pipelines while fostering student technical development and verified internship placement.",
    highlights: [
      "Architected high-concurrency microservices and automated n8n workflows eliminating operational bottlenecks.",
      "Spearheaded university-to-industry partnerships and placed 50+ peers into verified tech internships.",
      "Led ML optimization research achieving sub-200ms inference on production models.",
      "Mentored student developers on clean code architecture, full-stack pipelines, and security best practices.",
    ],
    technologies: [
      "Next.js",
      "Microservices",
      "n8n.io",
      "Python",
      "Flask",
      "Node.js",
      "Redis",
      "Leadership",
      "System Architecture",
    ],
  },
  {
    id: "exp-2",
    role: "Software Development Intern",
    organization: "WeWin Engineering Services & Suppliers Pvt. Ltd.",
    period: "May 2025 - June 2025",
    location: "Bhopal, India",
    type: "Internship",
    description:
      "Engineered scalable backend REST APIs, implemented responsive frontend interfaces, and optimized data transactions for client enterprise services.",
    highlights: [
      "Built modular REST API endpoints in Express/Node.js with rigorous validation and role-based security.",
      "Streamlined state management and frontend UI components in React, reducing page render bottlenecks.",
      "Collaborated in agile team sprints, code reviews, and production deployment cycles.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Git",
      "JavaScript",
    ],
  },
  {
    id: "exp-3",
    role: "Full Stack Web Intern",
    organization: "DataTrack",
    period: "April 2025 — June 2025",
    location: "Remote",
    type: "Internship",
    description:
      "Developed real-time telemetry dashboards, optimized database indexing, and built responsive customer portals with secure authentication flows.",
    highlights: [
      "Engineered dynamic analytics interfaces consuming live telemetry and customer transaction streams.",
      "Optimized PostgreSQL schema queries and indexing to significantly enhance report rendering speed.",
      "Integrated secure authentication protocols and granular user permission roles.",
    ],
    technologies: [
      "TypeScript",
      "React",
      "PostgreSQL",
      "Tailwind CSS",
      "Data Telemetry",
      "REST APIs",
      "N8n.io",
      "Automation",
    ],
  },
];

// Profile Metadata
export const PROFILE: Profile = {
  bio_text:
    "I'm an AI/ML Engineer & Full-Stack Developer who loves turning real-world problems into clean, fast, and reliable software. Whether I'm training ML models to predict risk or building full-stack platforms from scratch, I focus on practical tools that genuinely help people.",
  availability_status: true,
};

// Pure Synchronous / Direct Getter Functions
export function getProjects(): Project[] {
  return PROJECTS;
}

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function getExperiences(): Experience[] {
  return EXPERIENCES;
}

export function getProfile(): Profile {
  return PROFILE;
}
