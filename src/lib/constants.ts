import {
  Code2,
  Cpu,
  Database,
  Globe,
  Server,
  Shield,
} from "lucide-react";
import { TechCategory } from "@/components/TechCategoryCard";

export const PROJECT_CATEGORIES = [
  "All",
  "Full-Stack & Security",
  "Machine Learning & AI",
] as const;

export const TECH_CATEGORIES: TechCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "C#"],
  },
  {
    title: "Frontend & UI",
    icon: Globe,
    skills: ["React", "Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "ASP.NET Core",
      "REST APIs",
      "Swagger/OpenAPI",
      "JWT Auth",
      "RBAC",
      "CQRS",
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: Cpu,
    skills: [
      "Scikit-learn",
      "Gradient Boosting",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "InsightFace",
    ],
  },
  {
    title: "Databases & Messaging",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Entity Framework Core",
      "Mongoose",
      "RabbitMQ",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Shield,
    skills: ["Git / GitHub", "n8n", "Vercel", "Render", "Cloudinary"],
  },
];

export const ALL_SKILL_TAGS: string[] = Array.from(
  new Set(TECH_CATEGORIES.flatMap((category) => category.skills))
);
