export const jobs = [
  {
    company: "IMG.LY",
    role: "Frontend developer (working student)",
    place: "Bochum, Germany, remote",
    from: "2023-12",
    to: "2025-12",
    points: [
      "Built landing pages and reusable interface components in Next.js and Webflow.",
      "Wrote a Python crawler that turns the website into structured files for search engines and AI assistants.",
      "Automated the crawls and deliveries with n8n, and tested end to end with Playwright.",
      "Wrote four engineering guides for the company blog.",
    ],
    tools: ["Next.js", "Webflow", "Python", "Scrapy", "n8n", "Playwright", "AWS", "Google Cloud", "Docker", "FFmpeg"],
  },
  {
    company: "Capgemini",
    role: "Analyst and full-stack software engineer",
    place: "Mumbai, India",
    from: "2021-09",
    to: "2023-06",
    points: [
      "Developed full-stack applications for enterprise clients in Spring Boot, React and Angular.",
      "Built and tested REST APIs on PostgreSQL and MongoDB.",
      "Kept the CI/CD pipelines running in Scrum teams.",
    ],
    tools: ["Java", "Spring Boot", "React", "Angular", "PostgreSQL", "MongoDB"],
  },
];

export const studies = [
  {
    school: "FAU Erlangen-Nürnberg",
    short: "FAU",
    degree: "M.Sc.",
    subject: "Artificial Intelligence",
    place: "Erlangen, Germany",
    from: "2023-10",
    to: null,
    courses: ["Deep Learning", "Computer Graphics", "Representation Learning"],
  },
  {
    school: "Amal Jyothi College of Engineering",
    short: "Amal Jyothi",
    degree: "B.Tech.",
    subject: "Computer Science and Engineering",
    place: "Kerala, India",
    from: "2017-08",
    to: "2021-09",
    courses: ["Data Structures", "Programming Paradigms", "Algorithm Design and Analysis"],
  },
];

export const thesis = {
  status: "Master's thesis, in progress",
  title: "Finding anomalies in brain scans with diffusion models",
  summary:
    "I train a diffusion model on healthy brain scans only, so it learns what normal looks like. Given a test scan, whatever doesn't fit that picture points to a possible anomaly.",
  tools: ["Python", "PyTorch", "Diffusion models", "Hugging Face", "Medical imaging", "Anomaly detection", "NumPy", "Scikit-learn", "Matplotlib", "SLURM / HPC"],
};

export const certificates = ["AWS Cloud Practitioner", "React Basics, Meta", "Computer Vision Basics"];
export const languages = [
  { name: "English", level: "C1" },
  { name: "German", level: "B1" },
];
