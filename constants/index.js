import {
  FaTools,
  FaSyncAlt,
  FaMemory,
  FaPython,
  FaCuttlefish,
  FaFlask,
  FaDatabase,
  FaDocker,
  FaLinux,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaServer,
  FaBrain,
  FaMicrochip,
  FaProjectDiagram,
  FaTerminal,
  FaVial,
} from "react-icons/fa";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services = [
  {
    title: "AI / LLM Engineering",
    description:
      "Building practical AI applications with LLM APIs, RAG pipelines, tool calling, and agentic workflows with memory, task decomposition, and LangGraph.",
    image: "/projects/llm.jpeg",
    icon: FaBrain,
    skills: ["Python", "RAG", "Tool Calling", "LangGraph"],
  },
  {
    title: "Backend Development",
    description:
      "Developing Python backend systems, REST APIs, database integrations, and reliable application services.",
    image:
      "/projects/backend.jpeg",
    icon: FaServer,
    skills: ["Python", "Flask", "PostgreSQL"],
  },
  {
    title: "RAG Systems",
    description:
      "Designing retrieval pipelines with embeddings, vector search, hybrid retrieval, reranking, and citations.",
    image:
      "/projects/rag.jpeg",
    icon: FaProjectDiagram,
    skills: ["pgvector", "HNSW", "Reranking"],
  },
  {
    title: "Open-Source Engineering",
    description:
      "Contributing to real systems projects through C development, security validation, testing, and code review.",
    image:
      "/projects/contributing.jpeg",
    icon: FaMicrochip,
    skills: ["C", "Linux", "CMake"],
  },
];

const technologies = [
  { name: "Python", icon: FaPython, level: "Advanced" },
  { name: "C", icon: FaCuttlefish, level: "Intermediate" },
  { name: "Flask", icon: FaFlask, level: "Intermediate" },
  { name: "PostgreSQL", icon: FaDatabase, level: "Intermediate" },
  { name: "RAG / LLM Engineering", icon: FaBrain, level: "Intermediate" },
  { name: "Function / Tool Calling", icon: FaTools, level: "Intermediate" },
  { name: "ReAct Agents", icon: FaSyncAlt, level: "Intermediate" },
  { name: "Agent Memory", icon: FaMemory, level: "Intermediate" },
  { name: "Task Decomposition", icon: FaProjectDiagram, level: "Intermediate" },
  { name: "LangGraph", icon: FaProjectDiagram, level: "Intermediate" },
  { name: "pgvector / HNSW", icon: FaProjectDiagram, level: "Intermediate" },
  { name: "REST APIs", icon: FaServer, level: "Intermediate" },
  { name: "Git / GitHub", icon: FaGithub, level: "Advanced" },
  { name: "Docker", icon: FaDocker, level: "Intermediate" },
  { name: "Linux", icon: FaLinux, level: "Intermediate" },
  { name: "GitHub Actions", icon: FaGitAlt, level: "Intermediate" },
  { name: "CMake", icon: FaTerminal, level: "Intermediate" },
  { name: "Pytest", icon: FaVial, level: "Intermediate" },
];

const experiences = [
  {
    title: "Artificial Intelligence Intern",
    company_name: "Glynac AI",
    date: "Jan 2027 - Present",
    icon: FaMicrochip,
    iconBg: "#ffffff",
    logo: "/company-glynac.png",
    skills: [
      "Python",
      "Artificial Intelligence",
      "LLMs",
      "Data Preparation",
      "Model Evaluation"
    ],
    points: [
      "Contributing to practical AI engineering tasks and technical implementation.",
      "Working with Python-based workflows for data preparation and AI application development.",
      "Exploring and evaluating AI models, tools, and automation workflows.",
      "Documenting technical experiments, implementation progress, and findings."
    ],
  },
  {
    title: "Open-Source Security Contributor",
    company_name: "EmbeddedOS / eBoot",
    date: "2026 - Present",
    icon: FaMicrochip,
    iconBg: "#383E56",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    skills: ["C", "Security", "Regression Testing", "CMake", "Git"],
    points: [
      "Implemented shared image-slot boundary validation covering image headers, payloads, and TLVs.",
      "Integrated validation across secure boot, recovery, slot-management, and application-loading paths.",
      "Added regression tests for oversized images and TLV data crossing slot boundaries.",
      "Addressed maintainer feedback on compatibility, test coverage, safety guards, and source-file requirements.",
      "Submitted focused community PRs and verified host CMake configuration after build-system changes.",
    ],
  },
];

const projects = [
  {
    name: "CodeAtlas",
    description:
      "AI codebase intelligence system using RAG for natural-language search over software repositories. It combines code-aware chunking, embeddings, PostgreSQL + pgvector, hybrid retrieval, reranking, conversation history, and citation-grounded generation.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "RAG / LLM", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
    ],
    image: "/projects/CodeAtlas-ui-preview.png",
    source_code_link: "https://github.com/Mohammed18-19/CodeAtlas",
  },
  {
    name: "eBoot Security Contribution",
    description:
      "Open-source embedded bootloader contribution focused on shared image-slot boundary validation, secure boot paths, regression testing, and maintainer-reviewed C/CMake changes.",
    tags: [
      { name: "C", color: "blue-text-gradient" },
      { name: "Secure Boot", color: "green-text-gradient" },
      { name: "CMake", color: "pink-text-gradient" },
    ],
    image: "/projects/eboot.jpg",
    source_code_link: "https://github.com/embeddedos-org/eBoot/pull/109",
  },,

  {
    name: "AgriMarket Intelligence",
    description:
      "Agricultural intelligence platform for Morocco combining FAOSTAT production data, NASA POWER climate indicators, forecasting, and evidence-grounded AI investigations.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "LangGraph", color: "green-text-gradient" },
      { name: "Next.js", color: "pink-text-gradient" },
      { name: "Flask API", color: "blue-text-gradient" },
    ],
    image: "/projects/agrimarket-dashboard.png",
    source_code_link: "https://github.com/Mohammed18-19/agrimarket-intelligence",
    live_demo_link: "https://frontend-blush-omega-81.vercel.app/",
  },
];

export {
  services,
  technologies,
  experiences,
  projects,
};
