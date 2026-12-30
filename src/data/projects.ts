export type Category = "ai" | "fullstack" | "mobile" | "automation";

export const categoryLabels: Record<Category, string> = {
  ai: "AI and ML",
  fullstack: "Full-stack",
  mobile: "Mobile",
  automation: "Automation",
};

export interface Project {
  name: string;
  summary: string;
  points: string[];
  /** Names must match src/data/skills.ts to show up in the skills section. */
  tools: string[];
  categories: Category[];
  stats?: { value: string; label: string }[];
  /** Leave out for private repositories. */
  links?: { label: string; url: string }[];
}

/** The three projects with their own full-width panel, in order. */
export const featured = {
  controlnet: {
    name: "Adaptive ControlNet",
    summary:
      "ControlNet steers an image generator with an edge map. I rebuilt it on Stable Diffusion 1.5, then taught it how strongly to steer at each layer and each step.",
    points: [
      "A small network per UNet layer sets the control strength from the diffusion timestep.",
      "A CNN scores how reliable the edge map is and scales the signal to match.",
      "Trained on 118K COCO images on FAU's computing cluster.",
    ],
    tools: ["Python", "PyTorch", "Hugging Face", "Diffusion models", "OpenCV", "Scikit-learn", "SLURM / HPC", "Shell", "Linux"],
    categories: ["ai"],
    stats: [
      { value: "28.34", label: "FID, against a 37.83 baseline (lower is better)" },
      { value: "+15.6%", label: "conditioning fidelity" },
    ],
    links: [{ label: "Code on GitHub", url: "https://github.com/robinrj6/Adaptive-ControlNet" }],
  },
  cluster: {
    name: "Backup Cluster Manager",
    summary:
      "An open-source tool for running many backup servers from one screen, built by a student team at FAU for an industry partner.",
    points: [
      "Angular interface for nodes, users, permissions, backups and tasks.",
      "Reactive Spring Boot backend with PostgreSQL, all running in Docker Compose.",
      "Live metrics in Prometheus and Grafana, and stress tests in k6.",
    ],
    tools: ["Java", "Spring Boot", "Angular", "TypeScript", "PostgreSQL", "Docker", "Prometheus", "Grafana", "k6", "GitHub"],
    categories: ["fullstack"],
    stats: [
      { value: "333", label: "concurrent virtual users in the stress test" },
      { value: "99.95%", label: "of 24,196 checks passed" },
    ],
    links: [
      { label: "Code on GitHub", url: "https://github.com/amosproj/amos2025ws02-backup-cluster-manager" },
      {
        label: "Project report and video",
        url: "https://oss.cs.fau.de/2026/02/11/results-of-the-backup-cluster-manager-project-video-and-report-amos-winter-2025-26/",
      },
    ],
  },
  apply: {
    name: "Apply",
    summary:
      "My own job search assistant. It gathers job ads from many websites, compares them with my experience, and shows me which ones are worth applying to.",
    points: [
      "Sorts every job ad by how well it fits my skills and experience.",
      "AI reads the best ones and explains what fits, what's missing and how senior the role is.",
      "One page shows the results and keeps track of where I've applied.",
    ],
    tools: ["Python", "FastAPI", "LLM agents", "Claude API", "Ollama", "ChromaDB", "Embeddings", "Pydantic", "SQLite"],
    categories: ["ai", "automation"],
    stats: [
      { value: "9", label: "job sources searched in one go" },
      { value: "2", label: "steps: a quick sort of every ad, then a careful read of the best" },
    ],
  },
} satisfies Record<string, Project>;

/** Everything else, shown as an expandable list. */
export const projects: Project[] = [
  {
    name: "BusinessManager",
    summary:
      "Runs a company's bills and its team in one app. A local language model reads incoming bills and matches them to bank statements, while employee management covers roles, tasks and purchase requests.",
    points: [
      "Role-based access control (RBAC): admins build custom roles, and new users start with no permissions.",
      "Employees can ask for extra access for a day, a week or longer, and their supervisor decides.",
      "Purchase requests go up the supervisor chain for approval.",
      "Warns when a known supplier's bill suddenly names a different bank account.",
      "The AI assistant can only look up what the signed-in user is allowed to see.",
      "Ships as an installable macOS release, built with GitHub Actions.",
    ],
    tools: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Vite", "SQLite", "SQLAlchemy", "RBAC", "Ollama", "LLM agents", "GitHub Actions"],
    categories: ["fullstack", "ai", "automation"],
  },
  {
    name: "Map App",
    summary:
      "A 3D map where people and businesses add places, menus and discounts. Each place has a chat assistant that answers for it.",
    points: [
      "Go and PostgreSQL backend with three permission levels and an approval flow.",
      "A Go MCP server lets the chat assistant query live map data.",
      "3D Mapbox view that places markers with buildings in mind.",
    ],
    tools: ["Go", "Gin", "PostgreSQL", "Next.js", "React", "TypeScript", "Tailwind CSS", "Mapbox", "RBAC", "Ollama", "MCP servers"],
    categories: ["fullstack", "ai"],
  },
  {
    name: "Diffusion model from scratch",
    summary:
      "An image generator written in plain PyTorch: noise schedule, UNet with self-attention, and the sampling loop. It is the first step towards rebuilding all of ControlNet.",
    points: [
      "Trained on 25,000 images from the Fill50k dataset.",
      "300 diffusion steps, with validation, checkpoints and sample grids.",
    ],
    tools: ["Python", "PyTorch", "OpenCV", "Diffusion models"],
    categories: ["ai"],
    links: [{ label: "Code on GitHub", url: "https://github.com/robinrj6/ControlNet_revamp" }],
  },
  {
    name: "PneumoGAN",
    summary:
      "A GAN that creates synthetic chest X-rays, so pneumonia detectors can be trained when real scans are scarce. A team bachelor's project that became an IEEE Access paper.",
    points: ["Generated X-rays extend small medical datasets.", "Reached 91.4% recall and 87.71% precision on benchmark datasets."],
    tools: ["Python", "GANs", "Medical imaging", "NumPy", "Matplotlib"],
    categories: ["ai"],
    stats: [
      { value: "89.52%", label: "F1 score" },
      { value: "85%", label: "AUC" },
    ],
    links: [{ label: "Read the paper", url: "https://ieeexplore.ieee.org/document/9563341" }],
  },
  {
    name: "Assistant",
    summary: "A private chat and image generator that runs entirely on your own computer, with chat history.",
    points: ["Chat through Ollama, images through Stable Diffusion and ControlNet.", "Sized to run on modest hardware."],
    tools: ["Python", "FastAPI", "SQLAlchemy", "SvelteKit", "Ollama", "Hugging Face", "Diffusion models"],
    categories: ["ai", "fullstack"],
    links: [{ label: "Code on GitHub", url: "https://github.com/robinrj6/Assistant" }],
  },
  {
    name: "Deutschly",
    summary: "Daily flashcards for German B1 vocabulary.",
    points: [
      "Spaced repetition (SM-2) decides which words come back and when.",
      "Four exercise types: multiple choice, fill the gap, true or false, and word scramble.",
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Ollama"],
    categories: ["fullstack"],
    links: [{ label: "Code on GitHub", url: "https://github.com/robinrj6/Deutschly" }],
  },
  {
    name: "Batch video processor",
    summary: "Converts, resizes and compresses many videos at once, from the command line or through an API.",
    points: ["Reusable profiles for common jobs, plus custom FFmpeg operations.", "Runs in Docker. I wrote a guide to it for IMG.LY."],
    tools: ["FFmpeg", "Python", "FastAPI", "Docker", "Shell"],
    categories: ["fullstack", "automation"],
    links: [
      { label: "Code on GitHub", url: "https://github.com/robinrj6/FFmpeg-batch" },
      { label: "Read the guide", url: "https://img.ly/blog/building-a-production-ready-batch-video-processing-server-with-ffmpeg/" },
    ],
  },
  {
    name: "Inbox organiser",
    summary: "An n8n workflow that reads job-related emails, sorts them, and keeps the application tracker up to date.",
    points: [
      "A local Mistral model labels each email as a rejection, an invite or a follow-up.",
      "Updates go to Google Sheets, with a Telegram message for each one.",
    ],
    tools: ["n8n", "Ollama", "JavaScript"],
    categories: ["automation", "ai"],
  },
  {
    name: "Connect",
    summary: "An Android app for sending your mood to close friends as an emoji. Designed, built and finished in 7 days.",
    points: ["Google sign-in and friend requests.", "Live updates through Firebase."],
    tools: ["Kotlin", "Android Studio", "Firebase"],
    categories: ["mobile"],
    links: [{ label: "Code on GitHub", url: "https://github.com/robinrj6/connect" }],
  },
  {
    name: "Neural network by hand",
    summary: "A digit classifier written twice: once with every gradient worked out by hand, once in PyTorch.",
    points: ["97.8% test accuracy by hand, 98.0% validation accuracy in PyTorch."],
    tools: ["Python", "PyTorch", "NumPy", "Matplotlib"],
    categories: ["ai"],
    links: [{ label: "Code on GitHub", url: "https://github.com/robinrj6/MNIST_Pytorch" }],
  },
];

export const allProjects: Project[] = [...Object.values(featured), ...projects];
