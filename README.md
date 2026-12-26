# Abhiral Jain — AI/ML Engineer & Full-Stack Developer Portfolio

<div align="center">

<a href="https://abhiral-jain.vercel.app/">
  <img src="public/projects/abhiral1.jpeg" width="360" alt="Abhiral Jain Portfolio Preview" style="border-radius: 16px; border: 1px solid #222226;" />
</a>

### 🚀 Production-Grade Architectures • Interactive 3D WebGL • Sub-200ms ML Inference • Adaptive Cyberpunk Minimalist UX

[![Live Portfolio](https://img.shields.io/badge/Live_Site-abhiral--jain.vercel.app-00e5ff?style=for-the-badge&logo=vercel&logoColor=black)](https://abhiral-jain.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.35-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.185-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)

[**Live Experience**](https://abhiral-jain.vercel.app/) • [**Explore Featured Work**](#-featured-case-studies-showcased) • [**Architecture**](#-architecture--directory-map) • [**Trained Behavioral ML Classifier**](#1-analyticshudtsx--trained-behavioral-ml-classifier) • [**Terminal CLI**](#2-terminalclitsx--embedded-aj_os-shell) • [**Setup Guide**](#-quickstart--local-development)

</div>

---

## 💡 Important GitHub Profile Note

> **Note for GitHub Profile**: This repository is named `AbhiralJain`, matching your GitHub username, so GitHub by default renders this repository's README as your global GitHub profile page.
>
> **Recommended Workflow**:
> 1. Rename this repository to **`portfolio`** in GitHub Settings (e.g. `github.com/AbhiralJain07/portfolio`).
> 2. Create a dedicated special profile repository named **`AbhiralJain07`** (or create a short `README.md` at root using the included **[`PROFILE_README.md`](./PROFILE_README.md)**) with a clean bio, pinned flagship repos, and link to [abhiral-jain.vercel.app](https://abhiral-jain.vercel.app/).

---

## 🌟 Executive Overview

This repository houses the personal portfolio and creative engineering showcase of **Abhiral Jain** — AI/ML Engineer, Full-Stack Developer, and Lead Researcher & Development Lead at **EvolVIT** (VIT Bhopal University, CSE AI & ML '28).

Designed with an **industrial luxury / cyberpunk aesthetic**, the application combines cutting-edge web graphics with high-performance engineering rigor:

- 🧠 **Trained Behavioral ML Visitor Classifier (Analytics HUD)**: Real-time telemetry tracking 9 sensory dimensions (cursor velocity, scroll dynamics, hover distribution across visual/tech/nav elements, and speed-to-dwell ratios) evaluated against a trained **Multiclass Logistic Regression Softmax model** (weights shipped in JSON).
- 🔀 **Archetype-Driven Content Engine**: Rather than merely changing accent colors, the classifier dynamically adapts homepage content in real time:
  - 📋 **Recruiter Mode**: Metrics grid and verified career milestones move to the top, with a sticky "Download CV" action bar.
  - ⚡ **Engineer Mode**: Architecture diagrams, microservices topologies, and live ML risk simulation are expanded.
  - 🎨 **Designer Mode**: Interactive 3D WebGL golden-ratio particle sphere (`ParticleSphere`) and hero visual receive prominent stage.
  - 🧭 **Explorer Mode**: Default balanced discovery layout.
- ✈️ **Embedded Live CrashRisk Simulator**: Compact 11-parameter flight risk simulator feeding a live Flask endpoint on Render, displaying risk tiers, softmax probabilities, factor attributions, actual latency in milliseconds, and automatic cold-start fallback.
- 💻 **`AJ_OS` Interactive Terminal CLI**: In-browser shell featuring tab autocompletion, synthesized mechanical keystroke audio with visible mute toggle, `whoami`, `contact`, `projects`, and Matrix digital rain canvas.
- 📐 **5-Part Case Study Specification**: Every flagship project (`/projects/[id]`) adheres to a structured engineering review: *Problem & Constraints*, *Microservices Topology*, *Key Decisions & Tradeoffs*, *Quantified Results*, and *Engineering Retrospective*.
- 🪐 **Interactive 3D Graphics**: Three.js / React Three Fiber golden-ratio particle sphere loaded dynamically with mobile DPR clamping (`dpr={[1, 1.5]}`) and touch interaction support.

---

## 📸 Visual Design & Aesthetic Philosophy

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Palette Tokens                                                             │
├───────────────────┬─────────────────────────────────────────────────────────┤
│  Background       │  #0b0b0c  (Obsidian Void)                               │
│  Foreground       │  #f5f5f7  (Crisp Alabaster)                             │
│  Accent (Cyan)    │  #00e5ff  (Electric Neon Cyan — Explorer Mode)          │
│  Archetype Amber  │  #ffb300  (Recruiter Telemetry Mode)                    │
│  Archetype Emerald│  #10b981  (Designer Telemetry Mode)                     │
│  Archetype Violet │  #d500f9  (Engineer Telemetry Mode)                     │
│  Card Surface     │  #121215  (Deep Graphite)                               │
│  Borders          │  #222226  (Subtle Metallic Stroke)                      │
└───────────────────┴─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Complete Technology Stack

| Layer | Technologies | Purpose |
|---|---|---|
| **Core Framework** | Next.js 14 (App Router), React 18, TypeScript 5 | App Router architecture, dynamic routing (`/projects/[id]`), API routes, static generation |
| **Styling & Design** | Tailwind CSS 3.4, PostCSS, Custom CSS Variables | Design tokens, responsive grid, glassmorphism backdrop filters, custom scrollbars |
| **Animation & Motion** | GSAP 3.15, ScrollTrigger, Framer Motion 13.1, Lenis 1.3 | Kinetic text masks, parallax depth layers, magnetic cursor, smooth momentum scroll |
| **3D & WebGL** | Three.js 0.185, `@react-three/fiber`, `@react-three/drei` | Fibonacci spherical particle globe, mobile DPR optimization (`dpr={[1, 1.5]}`) |
| **Machine Learning** | Logistic Regression Softmax (Client), Gradient Boosting (CrashRisk) | Client-side 9-feature visitor classifier + Python/Scikit-Learn aviation risk model |
| **Data Architecture** | Pure Frontend Layer (`src/lib/data.ts`) + Next.js API Routes | Synchronous type-safe getters, zero DB latency, proxy endpoint with cold-start detection |
| **Audio & Canvas** | Web Audio API, HTML5 Canvas 2D Context | Keystroke click synthesizer with mute toggle, Matrix digital rain screensaver |

---

## 🏗️ Architecture & Directory Map

```text
portfolio/
├── public/                               # Static distribution assets
│   ├── Abhiral_Jain_Resume.pdf           # Primary verified PDF resume
│   ├── favicon.ico                       # Platform icon
│   ├── logo-white.png                    # Brand vector logo
│   └── projects/                         # Project media assets & cutouts
│       ├── abhiral1.jpeg                 # Main hero cutout portrait
│       ├── abhiral2.jpeg                 # Secondary scenic portrait
│       ├── atithi.jpg                    # Atithi VMS preview visual
│       ├── crashrisk.jpg                 # CrashRisk ML platform visual
│       └── itsm.jpg                      # ITSM Enterprise platform visual
├── src/
│   ├── app/                              # Next.js App Router root
│   │   ├── api/
│   │   │   └── crashrisk/predict/        # Next.js proxy route with cold-start fallback
│   │   ├── experience-projects/          # Career timeline + category-filtered project grid
│   │   ├── tech-stack-resume/            # Skills matrix & official resume viewer
│   │   ├── get-in-touch/                 # Direct contact & communication hub
│   │   ├── projects/
│   │   │   ├── [id]/                     # Dynamic 5-Part Case Study Route
│   │   ├── globals.css                   # Global theme tokens, spring easings, scrollbars
│   │   ├── layout.tsx                    # Root layout with OpenGraph, Twitter, HUD, & Cursor
│   │   ├── page.tsx                      # Dynamic Archetype-Driven Homepage
│   │   ├── robots.ts                     # Search engine crawler directives
│   │   └── sitemap.ts                    # Dynamic XML sitemap generator
│   ├── components/                       # Modular Reusable UI Systems
│   │   ├── AnalyticsHUD.tsx              # Trained Behavioral ML classifier & interactive test pills
│   │   ├── CrashRiskSimulator.tsx        # In-browser 11-parameter flight risk simulator
│   │   ├── CustomCursor.tsx              # Fluid dual-ring adaptive magnetic cursor
│   │   ├── HeroParallax.tsx              # 3D interactive parallax tilt card & touch handlers
│   │   ├── InteractivePhotoCard.tsx      # Screen-tracking 3D portrait visual with touch support
│   │   ├── ParticleSphere.tsx            # Three.js / R3F mathematical particle globe
│   │   ├── TerminalCLI.tsx               # AJ_OS terminal drawer with tab completion & audio toggle
│   │   ├── Navbar.tsx                    # Floating header with terminal launcher & status badge
│   │   └── Footer.tsx                    # Platform footer & social coordinates
│   └── lib/                              # Core utilities & data services
│       ├── classifierModel.ts            # Client-side Softmax Logistic Regression inference
│       ├── classifierWeights.json        # Calibrated weights, biases & feature normalizers
│       ├── data.ts                       # Verified static projects, case studies, and experiences
│       └── utils.ts                      # Class merger (`cn`) & image asset resolver
├── PROFILE_README.md                     # GitHub profile page README template
├── next.config.mjs                       # Next.js configuration & image domains
├── package.json                          # Dependencies and script definitions
└── tsconfig.json                         # TypeScript configuration & path aliases (`@/*`)
```

---

## 🧩 Deep Dive: Inside-Out Component Breakdown

### 1. `AnalyticsHUD.tsx` — Trained Behavioral ML Classifier
A sensory telemetry HUD that tracks visitor behavior across **9 real-time sensory channels** and computes softmax probabilities using a trained multiclass Logistic Regression model:

- **Sensory Features Tracked**:
  1. `cursorVelocity`: $dx/dt$ and $dy/dt$ in px/s with rolling smoothing buffer.
  2. `scrollDepth`: Document scroll percentage (0–100%).
  3. `scrollVelocity`: Vertical scroll burst speed.
  4. `dwellTime`: Total elapsed seconds on page.
  5. `idleRatio`: Proportion of inactive vs. active time.
  6. `visualRatio`: Hovers on 3D canvases, images, and parallax cards / total hovers.
  7. `techRatio`: Hovers on code tags, architecture nodes, and skill pills / total hovers.
  8. `navRatio`: Hovers on resume download, navigation links, and contact channels / total hovers.
  9. `speedToDwell`: Scroll depth divided by dwell time (speed-reading index).

- **Mathematical Inference**:
  $$z_c = b_c + \sum_{j=1}^9 w_{c,j} \cdot \left(\frac{x_j - \mu_j}{\sigma_j}\right)$$
  $$P(\text{Archetype} = c) = \frac{e^{z_c}}{\sum_{k} e^{z_k}}$$

- **Interactive Test Controls**:
  - Direct test pills (`[Auto]`, `[Recruiter]`, `[Designer]`, `[Engineer]`, `[Explorer]`) embedded right in the HUD so recruiters and interviewers can instantly preview content adaptations without waiting for telemetry calibration.

---

### 2. `CrashRiskSimulator.tsx` — In-Browser Live Risk Engine
A compact, cyberpunk-styled interactive aviation risk simulator:
- **11 Parameter Controls**: Aircraft age, maintenance recency, pilot flight hours (logarithmic weighting), pilot recency, weather severity, visibility, turbulence, airport complexity, flight time, season, and cargo type.
- **Render Cold-Start Resilience**: Connected to `/api/crashrisk/predict` with a 7-second timeout. If the free-tier Render container is sleeping, it renders an animated warming-up badge and automatically serves calibrated local gradient boosting inference so user experience never stumbles.
- **Quantified Output**: Actionable risk tier badge (`LOW`, `MODERATE`, `HIGH`, `CRITICAL`), class probability vectors, top contributing factor breakdown, and live round-trip latency in ms.

---

### 3. `TerminalCLI.tsx` — Embedded `AJ_OS` Shell
- **Global Keybinding**: Toggle anywhere by pressing backtick (`` ` ``) or clicking **CLI** in navigation.
- **Audio Control**: Synthesized mechanical click sound is **OFF by default** with a visible audio toggle button in the header.
- **Autocompletion**: Full `Tab` key completion across all registered shell commands.
- **Command Directory**:
  - `whoami` — Candidate identity, education, core metrics, and active availability.
  - `about` — Background and engineering mission statement.
  - `contact` — Instant email, LinkedIn, and GitHub links.
  - `experience` — Career timeline at EvolVIT, WeWin, and DataTrack.
  - `resume` / `cv` — Triggers instant opening of verified resume PDF.
  - `skills` / `stack` — Complete technical breakdown.
  - `projects` — Lists all verified production architectures.
  - `project <n>` — Dumps full case study breakdown for project index.
  - `hud` — Dumps live ML telemetry diagnostics.
  - `matrix` — Triggers full-screen interactive Matrix digital rain.

---

## 📂 Featured Case Studies Showcased

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 01. ATITHI — Multi-Tenant Visitor Management System                         │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Architecture: DPDP Act 2023 compliant, 6-tier RBAC hierarchy             │
│  • Microservices: Self-hosted facial recognition (Python/Flask/InsightFace) │
│  • Integrations: Telegram Bot approval workflows, rate-limiting, i18n       │
│  • Tech Stack: Node.js, Express, MongoDB, React, TypeScript, Python, Flask  │
│  • Case Study: https://abhiral-jain.vercel.app/projects/project-1           │
├─────────────────────────────────────────────────────────────────────────────┤
│ 02. CRASHRISK — Aviation Safety Intelligence Platform                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Machine Learning: 4-tier risk classification with sub-200ms inference    │
│  • Algorithm: Gradient Boosting Classifier, Scikit-Learn, NumPy, Pandas     │
│  • Simulator: 11-parameter interactive risk engine mapping non-obvious data │
│  • Tech Stack: Python, Flask, Scikit-Learn, React, TypeScript, Render PaaS  │
│  • Case Study: https://abhiral-jain.vercel.app/projects/project-2           │
├─────────────────────────────────────────────────────────────────────────────┤
│ 03. ITSM — Enterprise IT Service Management Platform                        │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Architecture: Realm-based multi-tenant isolation, 3-tier RBAC            │
│  • Automation: C# Background SLA worker for automated breach detection      │
│  • Analytics: Live telemetry & incident resolution charts (Recharts)        │
│  • Tech Stack: Next.js, ASP.NET Core, TypeScript, C#, PostgreSQL, JWT       │
│  • Case Study: https://abhiral-jain.vercel.app/projects/project-3           │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## ⚡ Quickstart & Local Development

### 1. Clone the Repository
```bash
git clone https://github.com/AbhiralJain07/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. All static case study data, ML weights, and interactive components load instantaneously.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 👤 About the Author

**Abhiral Jain**  
*AI/ML Engineer & Full-Stack Developer*  
🎓 **B.Tech Computer Science & Engineering (AI & ML)** — VIT Bhopal University (2024 – 2028)  
🏢 **Lead Researcher & Development Lead** — EvolVIT  

- **Portfolio**: [abhiral-jain.vercel.app](https://abhiral-jain.vercel.app/)
- **LinkedIn**: [linkedin.com/in/jainabhiral](https://www.linkedin.com/in/jainabhiral/)
- **GitHub**: [@AbhiralJain07](https://github.com/AbhiralJain07)
- **Email**: [jainabhiral7@gmail.com](mailto:jainabhiral7@gmail.com)

---

<div align="center">
  Crafted with Next.js 14, Three.js, GSAP, Tailwind CSS, and Applied ML.<br />
  © 2026 Abhiral Jain. All rights reserved.
</div>
