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
      "Multi-tenant VMS with JWT authentication, 6-tier RBAC, self-hosted facial recognition, and Telegram-based host approvals.",
    long_description:
      "Built a multi-tenant Visitor Management System (VMS) using Node.js, Express, MongoDB, React, and TypeScript with JWT authentication and a 6-tier Role-Based Access Control (RBAC) hierarchy ranging from Super Admin to Security. Designed with India's Digital Personal Data Protection (DPDP) Act 2023 privacy principles in mind, pairing TTL-based record retention with audit logging. Added a self-hosted facial recognition microservice (Python, Flask, InsightFace) for biometric check-in and blacklist matching, Telegram Bot host approvals to avoid paid SMS gateways, Swagger/OpenAPI-documented REST APIs with rate limiting, and runtime-configurable MasterData with 5-language localization.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React",
      "TypeScript",
      "Python",
      "Flask",
      "InsightFace",
      "Telegram Bot API",
      "Swagger/OpenAPI",
    ],
    image_url: "atithi",
    project_url: "https://visitor-management-system-ochre.vercel.app",
    github_url: "https://github.com/AbhiralJain07/visitor-management-system",
    metrics: "Multi-Tenant • 6-Tier RBAC • Self-Hosted Biometrics",
    sort_order: 0,
    created_at: new Date(2026, 5, 1).toISOString(),
    case_study: {
      problem:
        "Offices and shared facilities that rely on paper visitor logs expose visitors' phone numbers and ID details to anyone at the reception desk, creating clear data-privacy risks. Commercial visitor tools often require per-kiosk subscriptions and send biometric images to third-party cloud face-recognition APIs.",
      architecture_overview:
        "Atithi separates the React frontend, the Node.js multi-tenant REST API, and the Python facial recognition service so biometric matching runs within the application's own backend instead of an external cloud vision API.",
      architecture_nodes: [
        {
          name: "Client Portal & Kiosk UI",
          role: "Frontend User Interface",
          tech: "React, TypeScript, Tailwind CSS",
          details: "Self-check-in interface, digital visitor pass view, and runtime-configurable 5-language localization.",
          badge: "Vercel",
        },
        {
          name: "Core Business API",
          role: "Multi-Tenant API & Access Control",
          tech: "Node.js, Express.js, JWT, Swagger/OpenAPI",
          details: "6-tier RBAC authorization, tenant-scoped access middleware, rate limiting, audit logging, and Swagger-documented endpoints.",
          badge: "REST API",
        },
        {
          name: "Facial Recognition Service",
          role: "Biometric Check-In & Blacklist",
          tech: "Python, Flask, InsightFace",
          details: "Self-hosted face embedding pipeline for visitor check-in matching and blacklist checks without third-party vision APIs.",
          badge: "Render / Self-Hosted",
        },
        {
          name: "Telegram Host Approvals",
          role: "Host Notification Workflow",
          tech: "Telegram Bot API",
          details: "Sends interactive approval notifications to meeting hosts with inline actions, avoiding recurring SMS gateway costs.",
          badge: "Bot Integration",
        },
        {
          name: "MongoDB Storage",
          role: "Tenant-Scoped Persistence",
          tech: "MongoDB, Mongoose",
          details: "Tenant-isolated visitor records, configurable retention settings, MasterData localization, and audit log storage.",
          badge: "Document DB",
        },
      ],
      architecture_flow: [
        "1. Visitor checks in through the web kiosk interface and selects their host.",
        "2. Node.js API validates tenant scope and forwards the check-in image to the Python/Flask recognition service.",
        "3. InsightFace generates embeddings and checks for returning visitors or blacklist matches.",
        "4. Telegram Bot sends an approval request directly to the host.",
        "5. Once approved, the visitor pass is issued and the event is recorded in MongoDB audit logs.",
      ],
      key_decisions: [
        {
          decision: "Self-Hosted InsightFace vs. Cloud Face APIs",
          choice: "Self-hosted Python/Flask InsightFace service",
          alternatives: "Third-party cloud vision APIs (e.g., AWS Rekognition, Azure Face)",
          tradeoff: "Requires managing Python service memory and CPU inference directly instead of calling a managed endpoint.",
          rationale: "Keeps biometric processing within the application's own backend and avoids per-request cloud vision fees, aligning with data-minimization principles.",
        },
        {
          decision: "Telegram Bot Approvals vs. Paid SMS Gateways",
          choice: "Telegram Bot API notifications",
          alternatives: "Twilio SMS or commercial messaging APIs",
          tradeoff: "Requires hosts to have Telegram available to approve visitors.",
          rationale: "Removes recurring per-SMS charges while supporting richer interactive approve/reject prompts with visitor details.",
        },
        {
          decision: "6-Tier RBAC Architecture",
          choice: "Granular role middleware (Super Admin through Security)",
          alternatives: "Simple Admin vs. User role split",
          tradeoff: "Adds middleware complexity and more permission paths to test.",
          rationale: "Multi-tenant sites separate duties across administrators, receptionists, hosts, and security staff.",
        },
      ],
      results: [
        {
          metric: "6 Tiers",
          label: "Role-Based Access Control",
          detail: "Scoped permissions from Super Admin down to Security staff across tenants.",
        },
        {
          metric: "5 Languages",
          label: "Configurable Localization",
          detail: "Runtime-configurable MasterData supporting multi-language check-in flows.",
        },
        {
          metric: "Self-Hosted",
          label: "Biometric Pipeline",
          detail: "Python/Flask InsightFace service avoids external cloud face-recognition API fees.",
        },
        {
          metric: "OpenAPI",
          label: "Documented REST API",
          detail: "Swagger-documented endpoints with rate limiting and audit logging.",
        },
      ],
      retrospective: [
        {
          title: "Add Dedicated Vector Indexing",
          description: "Move embedding lookup out of in-memory NumPy matching into a dedicated vector index if enrolled directories grow substantially.",
        },
        {
          title: "Offline Check-In Queue",
          description: "Buffer kiosk check-ins in IndexedDB during intermittent connectivity and sync once the connection returns.",
        },
      ],
    },
  },
  {
    id: "project-2",
    title: "CrashRisk — Predictive Aviation Safety Intelligence",
    category: "Machine Learning & AI",
    description:
      "Full-stack ML web app classifying flight scenarios into 4 risk tiers using a Gradient Boosting Classifier and an 11-parameter simulator.",
    long_description:
      "Built a full-stack machine learning application that classifies flight scenarios into 4 risk tiers (Low, Moderate, High, Critical) using a Gradient Boosting Classifier trained in Scikit-learn on historical aviation incident data. Deployed the Flask API and interactive web interface on Render with an 11-parameter Risk Simulator that helps explore nonlinear interactions — such as how higher pilot flight experience affects risk under adverse weather conditions.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Gradient Boosting",
      "NumPy",
      "Pandas",
      "Flask",
      "React",
      "TypeScript",
    ],
    image_url: "crashrisk",
    project_url: "https://crashrisk.onrender.com",
    github_url: "https://github.com/AbhiralJain07/CrashRisk",
    metrics: "4 Risk Tiers • 11 Parameters • Gradient Boosting",
    sort_order: 1,
    created_at: new Date(2025, 8, 1).toISOString(),
    case_study: {
      problem:
        "Static checklists evaluate aviation risk factors largely in isolation. A single parameter such as weather severity or aircraft age behaves differently when combined with other operational variables like low visibility, deferred maintenance, or pilot experience.",
      architecture_overview:
        "CrashRisk takes 11 structured inputs across aircraft condition, pilot experience, weather, and airport context, runs them through a Scikit-learn Gradient Boosting pipeline served via Flask, and returns a 4-tier classification with class probabilities and key contributing factors.",
      architecture_nodes: [
        {
          name: "Risk Simulator UI",
          role: "Interactive Frontend",
          tech: "React, TypeScript",
          details: "Parameter sliders, preset scenarios, probability bars, and contributing-factor readouts.",
          badge: "Browser Client",
        },
        {
          name: "Flask Prediction API",
          role: "Model Serving Endpoint",
          tech: "Python, Flask",
          details: "Stateless /predict REST endpoint hosted on Render accepting validated parameter payloads.",
          badge: "Render",
        },
        {
          name: "Gradient Boosting Model",
          role: "Tabular Classifier",
          tech: "Scikit-learn, NumPy, Pandas",
          details: "Multiclass Gradient Boosting Classifier trained on historical aviation data to predict 4 risk tiers.",
          badge: "4 Risk Tiers",
        },
        {
          name: "Cold-Start Fallback Proxy",
          role: "Portfolio Demo Resilience",
          tech: "Next.js API Route",
          details: "Proxies requests to the live Render service and falls back to a local heuristic estimate while the free-tier container wakes up.",
          badge: "Demo Proxy",
        },
      ],
      architecture_flow: [
        "1. User adjusts 11 flight parameters across aircraft, crew, weather, and airport context.",
        "2. Client sends a debounced JSON payload to the /predict endpoint.",
        "3. Input features are scaled and passed into the Gradient Boosting Classifier.",
        "4. API returns the predicted risk tier (Low, Moderate, High, Critical) and probability breakdown.",
        "5. UI displays the tier badge, probability bars, and top contributing factors.",
      ],
      key_decisions: [
        {
          decision: "Gradient Boosting vs. Deep Neural Network",
          choice: "Scikit-learn Gradient Boosting Classifier",
          alternatives: "Multi-Layer Perceptron, Random Forest",
          tradeoff: "Designed specifically for structured tabular inputs rather than unstructured media.",
          rationale: "Tree-based boosting handles nonlinear thresholds across mixed numeric and categorical aviation inputs cleanly and runs easily on lightweight CPU hosting.",
        },
        {
          decision: "Logarithmic Scaling for Pilot Hours",
          choice: "Log-scaled pilot hours during preprocessing",
          alternatives: "Raw linear flight hours",
          tradeoff: "Adds a simple preprocessing step.",
          rationale: "Captures diminishing marginal change as total flight hours grow large compared to early-career hours.",
        },
        {
          decision: "4-Tier Output vs. Binary Classification",
          choice: "4 risk tiers (Low, Moderate, High, Critical)",
          alternatives: "Binary risk / no-risk output",
          tradeoff: "Requires multiclass prediction and probability calibration.",
          rationale: "Gives users finer-grained feedback than a stark yes/no label when comparing scenarios.",
        },
      ],
      results: [
        {
          metric: "4 Tiers",
          label: "Risk Classification",
          detail: "Low, Moderate, High, and Critical risk tiers with probability distribution output.",
        },
        {
          metric: "11 Inputs",
          label: "Interactive Parameters",
          detail: "Covers aircraft age, maintenance recency, pilot hours/recency, weather, visibility, turbulence, and airport context.",
        },
        {
          metric: "3 Presets",
          label: "Scenario Comparisons",
          detail: "Quickly compare baseline, severe storm, and high-experience pilot scenarios side by side.",
        },
        {
          metric: "Deployed",
          label: "Live Render Demo",
          detail: "Publicly accessible Flask deployment with cold-start fallback handling inside this portfolio.",
        },
      ],
      retrospective: [
        {
          title: "Eliminate Cold-Start Latency",
          description: "Free-tier Render instances spin down when idle. Exporting a portable model format for edge or always-on hosting would make demo responses consistently fast.",
        },
        {
          title: "Publish Formal Evaluation Metrics",
          description: "Document dataset provenance, class balance, cross-validation confusion matrix, and macro-F1 scores directly alongside the model artifact.",
        },
      ],
    },
  },
  {
    id: "project-3",
    title: "ITSM — IT Service Management Platform",
    category: "Full-Stack & Security",
    description:
      "Multi-tenant IT service management app built with Next.js, ASP.NET Core, PostgreSQL, RabbitMQ, RBAC, and SLA tracking.",
    long_description:
      "Developed during my Software Development internship at WeWin Engineering to streamline incident management, service requests, and asset tracking. Structured with Clean Architecture and CQRS across an ASP.NET Core Web API and Next.js frontend. Implements realm-based multi-tenancy with EF Core global query filters, JWT authentication with refresh tokens, 3-tier Role-Based Access Control (Admin, Agent, User), RabbitMQ asynchronous messaging for workflow automation and SLA tracking, and Recharts analytics dashboards.",
    technologies: [
      "Next.js",
      "ASP.NET Core",
      "TypeScript",
      "C#",
      "Entity Framework Core",
      "PostgreSQL",
      "RabbitMQ",
      "JWT Auth",
      "Tailwind CSS",
      "Recharts",
    ],
    image_url: "itsm",
    project_url: "https://github.com/AbhiralJain07/ITSM",
    github_url: "https://github.com/AbhiralJain07/ITSM",
    metrics: "Clean Architecture • CQRS • SLA Tracking",
    sort_order: 2,
    created_at: new Date(2025, 11, 1).toISOString(),
    case_study: {
      problem:
        "Internal IT teams tracking incidents, service requests, and assets across departments need strict separation between tenant realms, clear role boundaries between admins, agents, and end users, and reliable tracking of SLA deadlines before tickets slip.",
      architecture_overview:
        "ITSM pairs a Next.js App Router frontend with an ASP.NET Core Web API organized around Clean Architecture and CQRS. Tenant scoping is applied at the data access layer via Entity Framework Core global query filters, while RabbitMQ and background workers handle asynchronous workflow and SLA tracking tasks.",
      architecture_nodes: [
        {
          name: "Next.js App Router Client",
          role: "Incident & Request Workspace",
          tech: "Next.js, TypeScript, Tailwind CSS, Recharts",
          details: "Ticket lifecycle views, SLA status indicators, and role-based analytics dashboards for Admin, Agent, and User roles.",
          badge: "Frontend",
        },
        {
          name: "ASP.NET Core Web API",
          role: "Backend Core & Auth",
          tech: "C#, ASP.NET Core, CQRS",
          details: "Clean Architecture command/query handlers, JWT authentication with refresh tokens, and realm-based access middleware.",
          badge: "REST API",
        },
        {
          name: "Messaging & SLA Worker",
          role: "Asynchronous Processing",
          tech: "RabbitMQ, .NET BackgroundService",
          details: "Processes asynchronous workflow events and checks active ticket SLA targets against configured priority windows.",
          badge: "Async Worker",
        },
        {
          name: "PostgreSQL Database",
          role: "Relational Persistence",
          tech: "PostgreSQL, Entity Framework Core",
          details: "Realm-scoped relational schema with EF Core global query filters, migrations, and indexed ticket lookups.",
          badge: "Relational DB",
        },
      ],
      architecture_flow: [
        "1. User signs in within their assigned realm and receives a JWT session with refresh-token support.",
        "2. User submits an incident, service request, or asset update through the Next.js workspace.",
        "3. ASP.NET Core routes the request through CQRS handlers and stamps the authenticated realm via EF Core.",
        "4. RabbitMQ and the background worker process asynchronous automation events and evaluate SLA deadlines.",
        "5. Recharts dashboards update ticket volume, open queues, and resolution trends for authorized roles.",
      ],
      key_decisions: [
        {
          decision: "Shared Database with EF Core Global Query Filters",
          choice: "Single PostgreSQL schema with tenant/realm query filters",
          alternatives: "Database-per-tenant, Schema-per-tenant",
          tradeoff: "Requires discipline and tests so filters are not unintentionally bypassed on raw queries.",
          rationale: "Keeps migrations and local/internship deployment straightforward while automatically applying realm filters across standard EF Core queries.",
        },
        {
          decision: "HttpOnly Cookies & Refresh Tokens",
          choice: "JWT auth with refresh tokens stored in HttpOnly cookies",
          alternatives: "Tokens stored in browser localStorage",
          tradeoff: "Requires careful CORS and CSRF configuration across frontend and API.",
          rationale: "Reduces risk of client-side JavaScript reading access tokens during XSS scenarios compared to localStorage.",
        },
        {
          decision: "Clean Architecture, CQRS & RabbitMQ",
          choice: "Separated command/query layers with async queue processing",
          alternatives: "Monolithic synchronous controller handlers",
          tradeoff: "More boilerplate files and local setup overhead.",
          rationale: "Keeps SLA monitoring and workflow automation decoupled from request/response latency and makes modules easier to maintain.",
        },
      ],
      results: [
        {
          metric: "3 Roles",
          label: "RBAC Permissions",
          detail: "Distinct workflows and views for Admin, Agent, and User accounts.",
        },
        {
          metric: "CQRS",
          label: "Clean Architecture",
          detail: "Separated read/write handlers keeping business rules decoupled from transport.",
        },
        {
          metric: "Async",
          label: "SLA & Queue Processing",
          detail: "Background SLA monitoring paired with RabbitMQ workflow messaging.",
        },
        {
          metric: "Analytics",
          label: "Role Dashboards",
          detail: "Recharts dashboards tracking ticket lifecycle, queues, and closure activity.",
        },
      ],
      retrospective: [
        {
          title: "Real-Time Queue Updates via SignalR",
          description: "Replace periodic refreshes on active ticket boards with ASP.NET Core SignalR WebSockets for immediate agent updates.",
        },
        {
          title: "Automated Integration Tests for Tenant Filters",
          description: "Add end-to-end tests covering every endpoint to continuously verify cross-realm isolation and RBAC edge cases.",
        },
      ],
    },
  },
];

// Verified Work & Leadership Experience (Aligned with Abhiral_Jain_Resume.pdf)
export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "President (prev. Research Team Lead)",
    organization: "EvolVIT",
    period: "Sept 2025 – Present",
    location: "VIT Bhopal University, Bhopal",
    type: "Research & Lead",
    description:
      "President (Sept 2026 – Present) and former Research Team Lead (Sept 2025 – Sept 2026) at EvolVIT, VIT Bhopal University.",
    highlights: [
      "Lead EvolVIT's strategic direction, team operations, and technical initiatives to strengthen the club's industry presence.",
      "Drive industry collaborations, technical events, and student-led initiatives focused on real-world problem-solving.",
      "Previously served as Research Team Lead (Sept 2025 – Sept 2026), coordinating applied engineering and research initiatives across student teams.",
    ],
    technologies: [
      "Leadership",
      "Applied Research",
      "Startup Partnerships",
      "Technical Mentorship",
      "Event Operations",
    ],
  },
  {
    id: "exp-2",
    role: "Software Development Intern",
    organization: "WeWin Engineering Services & Suppliers Pvt. Ltd.",
    period: "May 2026 – June 2026",
    location: "Bhopal, India (On-site)",
    type: "Internship",
    description:
      "Developed an IT Service Management (ITSM) platform covering incident management, service requests, and asset tracking workflows.",
    highlights: [
      "Built full-stack ITSM workflows using Next.js, TypeScript, .NET (ASP.NET Core), PostgreSQL, and RabbitMQ.",
      "Implemented RBAC, JWT authentication with refresh tokens, ticket lifecycle management, SLA monitoring, and analytics dashboards for Admin, Agent, and User roles.",
      "Applied Clean Architecture and CQRS principles with asynchronous background processing for workflow automation and SLA tracking.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "ASP.NET Core",
      "C#",
      "PostgreSQL",
      "RabbitMQ",
      "JWT Auth",
      "RBAC",
    ],
  },
  {
    id: "exp-3",
    role: "Full Stack Intern",
    organization: "DataTrack",
    period: "April 2026 – June 2026",
    location: "Remote",
    type: "Internship",
    description:
      "Building API integration and workflow automation pipelines with n8n to streamline recurring data processing operations.",
    highlights: [
      "Built n8n automation pipelines integrating 5+ external APIs to streamline recurring data processing workflows and reduce manual effort.",
      "Designed multi-node data transformation logic handling API orchestration across external services.",
    ],
    technologies: [
      "n8n",
      "REST APIs",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Workflow Automation",
    ],
  },
];

// Profile Metadata
export const PROFILE: Profile = {
  bio_text:
    "Computer Science undergraduate specializing in AI & ML at VIT Bhopal University. I build full-stack web applications, backend APIs, automation pipelines, and applied machine learning tools—focused on practical, maintainable engineering.",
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

export function filterProjects(projects: Project[], category: string): Project[] {
  if (category === "All") return projects;
  const query = category.toLowerCase();
  return projects.filter(
    (p) =>
      p.category === category ||
      p.technologies?.some((t) => t.toLowerCase().includes(query))
  );
}
