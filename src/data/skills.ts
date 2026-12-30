import { allProjects } from "./projects";
import { jobs, thesis } from "./career";

export type SkillGroup = "ai" | "frontend" | "backend" | "cloud" | "mobile";

export const groupLabels: Record<SkillGroup, string> = {
  ai: "AI and ML",
  frontend: "Frontend",
  backend: "Backend",
  cloud: "Cloud and tools",
  mobile: "Mobile",
};

/** Skills per group. Where each one was used is worked out from the projects and jobs. */
const byGroup: Record<SkillGroup, string[]> = {
  ai: [
    "Python", "PyTorch", "TensorFlow", "Diffusion models", "GANs", "Anomaly detection", "Medical imaging", "Hugging Face", "OpenCV", "Scikit-learn",
    "NumPy", "Pandas", "Matplotlib", "LLM agents", "MCP servers", "Claude API", "Ollama", "ChromaDB", "Embeddings",
  ],
  frontend: ["TypeScript", "JavaScript", "React", "Next.js", "Angular", "SvelteKit", "Astro", "Tailwind CSS", "Vite", "Mapbox", "Webflow", "Figma"],
  backend: ["Java", "Spring Boot", "Go", "Gin", "FastAPI", "Node.js", "C++", "Rust", "PostgreSQL", "MongoDB", "SQLite", "SQLAlchemy", "Prisma", "Pydantic", "RBAC"],
  cloud: ["Docker", "AWS", "Google Cloud", "Cloudflare", "GitHub Actions", "SLURM / HPC", "Linux", "Shell", "Prometheus", "Grafana", "k6", "Playwright", "Scrapy", "n8n", "FFmpeg", "Git"],
  mobile: ["Kotlin", "Android Studio", "Firebase"],
};

/** Picked up in recent projects. */
const recent = new Set([
  "LLM agents", "MCP servers", "Claude API", "ChromaDB", "Embeddings", "Diffusion models", "Anomaly detection", "Medical imaging",
  "Pydantic", "RBAC", "Prisma", "Gin", "Vite", "SQLite", "GitHub Actions", "k6", "Playwright", "Scrapy",
]);

/** Used in places that are not in the project or job lists. */
const extra: Record<string, string[]> = {
  Astro: ["this website"],
  Cloudflare: ["this website"],
  TypeScript: ["this website"],
};

export const skills = (Object.keys(byGroup) as SkillGroup[]).flatMap((group) =>
  byGroup[group].map((name) => ({
    name,
    group,
    recent: recent.has(name),
    usedIn: [
      ...allProjects.filter((p) => p.tools.includes(name)).map((p) => p.name),
      ...jobs.filter((j) => j.tools.includes(name)).map((j) => j.company),
      ...(thesis.tools.includes(name) ? ["my master's thesis"] : []),
      ...(extra[name] ?? []),
    ],
  })),
);
