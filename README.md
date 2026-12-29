# Abhiral Jain — Portfolio

Personal developer portfolio for **Abhiral Jain**, a B.Tech CSE (AI & ML) student at VIT Bhopal University, President at EvolVIT, and full-stack & applied ML developer.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP ScrollTrigger**, **Lenis**, and a custom **WebGL** particle portrait.

**Live:** [abhiral-jain.vercel.app](https://abhiral-jain.vercel.app)

---

## Features

- **Orbit Cards Hero** — Scaled 1440×981 3D orbiting-card showcase on desktop/tablet with a dedicated responsive hero layout on mobile.
- **Interactive WebGL Particle Portrait & Biography (`#about`)** — Thousands of GPU-rendered ink particles (`22,000` on mobile, `52,000` on desktop) collected from across the full viewport into a 3D cursor-reactive portrait beside a scroll-scrubbed typewriter biography (`ScrollTypewriter`) and tilt-responsive glass metric cards (`AboutMetricsGrid`). Automatically adapts for `prefers-reduced-motion`.
- **Work Experience (`#experience`)** — Scroll-driven 3D depth-flight card stack (`DepthExperience`) on desktop/tablet and a clean vertical card layout on mobile, covering roles at EvolVIT, WeWin Engineering, and DataTrack.
- **Featured Projects (`#projects`)** — GSAP ScrollTrigger 3D rotating horizontal track (`CardsRotateSlider`) with category filtering, plus dedicated case-study pages (`/projects/[id]`).
- **CrashRisk Live Simulator Proxy** — Serverless endpoint (`POST /api/crashrisk/predict`) forwarding 11 flight-risk inputs to the Render-hosted Flask Gradient Boosting API with a 7-second timeout and local heuristic fallback during cold starts.
- **Technical Stack (`#skills`)** — Dual-row infinite marquee (`LogoCloudMarquee`) paired with an interactive 2D-canvas 3D geodesic sphere (`TechOrbit3D`).
- **Resume & Contact (`#resume`, `#contact`)** — Interactive resume preview card with direct PDF download (`/Abhiral_Jain_Resume.pdf`), live IST clock, one-click email copy, and a `mailto:` message composer with clipboard backup.
- **Global Polish** — Lenis smooth scrolling, subtle background `FlickeringGrid`, custom cursor on fine-pointer devices, interactive marker-wordmark footer, and a toggleable Terminal CLI (press `` ` ``).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 14.2 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3, `clsx`, `tailwind-merge` |
| Motion & 3D | WebGL (custom GLSL shaders), Framer Motion, GSAP ScrollTrigger, Lenis, Three.js / React Three Fiber |
| Icons | `lucide-react` |
| Hosting & SEO | Vercel, dynamic `sitemap.ts`, `robots.ts`, Open Graph & Twitter metadata |

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Main single-page portfolio (Hero, Particle Portrait & Bio, Experience, Projects, Skills, Resume, Contact) |
| `/experience-projects` | Combined experience and projects view with metrics overview |
| `/projects/[id]` | Detailed project case study (`project-1` Atithi, `project-2` CrashRisk, `project-3` ITSM) |
| `/tech-stack-resume` | Dedicated tech stack and resume page |
| `/get-in-touch` | Dedicated contact page |
| `/experience`, `/projects`, `/stack`, `/resume`, `/contact` | Redirect aliases to their corresponding sections |
| `POST /api/crashrisk/predict` | Proxy endpoint for the CrashRisk ML model with cold-start fallback |
| `/robots.txt`, `/sitemap.xml` | Generated SEO routes |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm**

### Local Development

```bash
git clone https://github.com/AbhiralJain07/AbhiralJain.git
cd AbhiralJain
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`next lint`) |

---

## Project Structure

```text
src/
├── app/
│   ├── api/crashrisk/predict/route.ts  # CrashRisk API proxy + local fallback
│   ├── experience-projects/page.tsx    # Combined experience & projects page
│   ├── get-in-touch/page.tsx           # Dedicated contact page
│   ├── projects/[id]/page.tsx          # Dynamic project case studies
│   ├── tech-stack-resume/page.tsx      # Dedicated stack & resume page
│   ├── globals.css                     # Theme variables, Lenis & utility styles
│   ├── layout.tsx                      # Root layout, metadata, persistent chrome
│   ├── orbit-fonts.css                 # Display & body font faces
│   ├── page.tsx                        # Primary portfolio landing page
│   ├── robots.ts                       # Robots metadata
│   └── sitemap.ts                      # Sitemap metadata
├── components/
│   ├── ParticlePortraitScroll.tsx      # Full-viewport WebGL portrait + scroll-scrubbed bio
│   ├── ScrollTypewriter.tsx            # Zero-shift scroll-linked typewriter text
│   ├── AboutMetricsGrid.tsx            # Scroll-revealed 3D tilt glass metric cards
│   ├── DepthExperience.tsx             # 3D depth-flight work experience cards
│   ├── ProjectsShowcase.tsx            # Filterable projects wrapper
│   ├── ProjectCard.tsx                 # Project card component
│   ├── ResumeCard.tsx                  # Resume highlights & PDF preview card
│   ├── ContactSection.tsx              # Contact links, live IST clock & mailto form
│   ├── Navbar.tsx                      # Scroll-aware floating pill navbar & mobile drawer
│   ├── TerminalCLI.tsx                 # Interactive keyboard-triggered CLI drawer
│   └── ui/
│       ├── orbit-cards-hero.tsx        # Orbit hero (desktop stage + mobile layout)
│       ├── cards-rotate-slider.tsx     # GSAP 3D horizontal rotating track
│       ├── logo-cloud-marquee.tsx      # Dual-row tech stack marquee
│       ├── tech-orbit-3d.tsx           # Interactive geodesic sphere canvas
│       ├── marker-wordmark-footer.tsx  # Hand-drawn SVG wordmark footer
│       └── flickering-grid.tsx         # Ambient paper-grid background
└── lib/
    ├── site-config.ts                  # Identity, links, nav items & resume metadata
    ├── data.ts                         # Projects, case studies, experiences & profile
    ├── constants.ts                    # Shared filter categories & constants
    └── utils.ts                        # Classname and image helper utilities
public/
├── Abhiral_Jain_Resume.pdf             # Downloadable resume PDF
├── about/                              # Bio / field-view imagery
└── projects/                           # Portrait and project preview images
```

---

## Customization

- **Personal info, links, nav & hero copy:** Edit [`src/lib/site-config.ts`](src/lib/site-config.ts).
- **Projects, case studies, work experience & bio text:** Edit [`src/lib/data.ts`](src/lib/data.ts).
- **Resume PDF:** Replace [`public/Abhiral_Jain_Resume.pdf`](public/Abhiral_Jain_Resume.pdf).
- **Particle portrait source:** Replace `public/projects/abhiral1.jpeg` (black background is automatically flood-fill removed in WebGL preparation).

---

## Contact

- **Email:** [jainabhiral7@gmail.com](mailto:jainabhiral7@gmail.com)
- **GitHub:** [@AbhiralJain07](https://github.com/AbhiralJain07)
- **LinkedIn:** [in/jainabhiral](https://www.linkedin.com/in/jainabhiral/)
