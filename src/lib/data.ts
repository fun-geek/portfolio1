// ============================================================
// PORTFOLIO DATA — update this file to change all content
// ============================================================

export const personalInfo = {
  name: "Meghna Chatterjee",
  firstName: "Meghna",
  tagline: "AI Engineer & Product Builder",
  roles: [
    "AI Engineer",
    "Full Stack Developer",
    "Java Backend Developer",
    "Founder",
    "Product Builder",
  ],
  bio: "I build systems that think, learn, and scale. Specializing in AI engineering and full-stack product development, I bridge the gap between cutting-edge machine learning research and production-ready software — from LLM pipelines and deepfake detection to scalable Java backends and modern React applications.",
  bioShort:
    "AI Engineer building production systems that think, learn, and scale.",
  location: "India",
  available: true,
  email: "meghna@example.com",
  github: "https://github.com/meghna",
  linkedin: "https://linkedin.com/in/meghna",
  resume: "/resume.pdf",
};

// ============================================================
// EXPERIENCE
// ============================================================

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyType: string;
  duration: string;
  location: string;
  description: string;
  highlights: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "AI Engineer & Founder",
    company: "Stealth AI Startup",
    companyType: "Startup",
    duration: "2024 — Present",
    location: "Remote",
    description:
      "Building a stealth AI product from the ground up. Architecting multi-agent LLM pipelines, designing the full-stack system, and shipping features end-to-end as a solo founder.",
    highlights: [
      "Designed agentic AI workflows using Gemini API and custom orchestration",
      "Built deepfake detection pipeline achieving 94% accuracy on benchmark datasets",
      "Deployed production-grade RAG system handling 10K+ queries/day",
      "Architected multi-tenant backend with Java Spring Boot + PostgreSQL",
    ],
    tech: [
      "Python",
      "Gemini API",
      "LangChain",
      "Java",
      "Spring Boot",
      "Next.js",
      "PostgreSQL",
    ],
  },
  {
    id: "exp-2",
    role: "Full Stack Developer",
    company: "Tech Innovation Lab",
    companyType: "Product Company",
    duration: "2023 — 2024",
    location: "Hybrid",
    description:
      "Led frontend and backend development for multiple client products. Introduced AI-powered features that drove user engagement up by 35%.",
    highlights: [
      "Rebuilt core SaaS dashboard with React + Redux Toolkit, reducing load time by 60%",
      "Integrated OpenCV-based image processing pipeline for content moderation",
      "Implemented CI/CD pipelines and Docker containerization for 5 services",
      "Mentored junior developers and conducted weekly code reviews",
    ],
    tech: [
      "React",
      "Node.js",
      "Python",
      "OpenCV",
      "MongoDB",
      "Docker",
      "TypeScript",
    ],
  },
  {
    id: "exp-3",
    role: "Java Backend Developer",
    company: "Enterprise Solutions Ltd",
    companyType: "Enterprise",
    duration: "2022 — 2023",
    location: "On-site",
    description:
      "Maintained and optimized high-throughput Java microservices serving 500K+ daily users. Led migration from monolith to microservices architecture.",
    highlights: [
      "Reduced API response time by 42% through query optimization and caching",
      "Migrated 3 legacy monolith modules to Spring Boot microservices",
      "Built real-time notification system using Apache Kafka + WebSockets",
      "Achieved 99.9% uptime through proactive performance monitoring",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Apache Kafka",
      "Redis",
      "Hibernate",
      "REST APIs",
    ],
  },
];

// ============================================================
// PROJECTS
// ============================================================

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tech: string[];
  role: string;
  duration: string;
  challenge: string;
  architecture: string;
  results: string;
  impact: string;
  github?: string;
  demo?: string;
  color: string;
  accentColor: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "deepguard",
    title: "DeepGuard",
    subtitle: "Deepfake Detection Platform",
    description:
      "A production-grade deepfake and malicious content detection platform powered by custom-trained neural networks and computer vision pipelines.",
    longDescription:
      "DeepGuard is an AI safety tool that identifies AI-generated deepfakes, manipulated media, and malicious content with high accuracy. Built with a custom EfficientNet + YOLO hybrid architecture, it processes video and image streams in near-real-time.",
    tech: [
      "Python",
      "PyTorch",
      "OpenCV",
      "YOLO",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
    ],
    role: "Lead AI Engineer",
    duration: "5 Months",
    challenge:
      "Existing deepfake detectors had 70–75% accuracy and were too slow for real-time use, missing temporal inconsistencies in video sequences.",
    architecture:
      "EfficientNet-B4 for frame-level classification + LSTM for temporal sequence modeling. REST API with FastAPI serving predictions, Next.js dashboard for media upload and results visualization.",
    results:
      "94% detection accuracy on FaceForensics++ benchmark, 3x faster than baseline models, processing 30fps video streams.",
    impact: "94% accuracy · 30fps real-time · 5× faster than baseline",
    github: "https://github.com/meghna/deepguard",
    demo: "#",
    color: "#6C63FF",
    accentColor: "#00D4FF",
    tags: ["Computer Vision", "Deep Learning", "AI Safety"],
  },
  {
    id: "agentflow",
    title: "AgentFlow",
    subtitle: "Multi-Agent AI Orchestration",
    description:
      "An agentic AI framework that orchestrates multiple LLM agents to autonomously complete complex multi-step software engineering tasks.",
    longDescription:
      "AgentFlow enables you to define goal-oriented AI agents that collaborate, delegate subtasks, and use tools to autonomously ship features. Built on Gemini API with a custom state machine orchestrator.",
    tech: [
      "Python",
      "Gemini API",
      "LangChain",
      "FastAPI",
      "React",
      "Redis",
      "Docker",
    ],
    role: "Founder & Architect",
    duration: "4 Months",
    challenge:
      "LLM agents frequently lose context over long task chains, producing inconsistent output and failing to recover from errors gracefully.",
    architecture:
      "State-machine-based orchestrator with persistent memory via Redis. Each agent has a defined role, tool access, and retry logic. Gemini API for generation, LangChain for tool integration.",
    results:
      "Completed 78% of benchmark coding tasks autonomously, 3.2x faster than single-agent approaches.",
    impact: "78% task completion · 3.2× speed gain · 10K+ API calls/day",
    github: "https://github.com/meghna/agentflow",
    demo: "#",
    color: "#00D4FF",
    accentColor: "#6C63FF",
    tags: ["AI Agents", "LLMs", "Automation"],
  },
  {
    id: "visionlens",
    title: "VisionLens",
    subtitle: "Real-Time Computer Vision API",
    description:
      "A high-performance computer vision API offering object detection, scene understanding, and visual search capabilities as a developer-first service.",
    longDescription:
      "VisionLens provides a simple REST API for advanced computer vision tasks — YOLO-based object detection, semantic segmentation, and visual similarity search. Built to handle production load with <100ms latency.",
    tech: [
      "Python",
      "YOLO",
      "TensorFlow",
      "OpenCV",
      "FastAPI",
      "MongoDB",
      "React",
    ],
    role: "Solo Builder",
    duration: "3 Months",
    challenge:
      "Existing CV APIs were expensive, slow, and required complex integrations. Developers needed a simple, affordable, low-latency alternative.",
    architecture:
      "YOLOv8 for detection, CLIP for visual embeddings, MongoDB Atlas Vector Search for similarity queries. Async FastAPI with worker pool for concurrent request handling.",
    results:
      "<100ms average latency, 99.2% uptime, processing 50K+ images per day.",
    impact: "<100ms latency · 50K images/day · 99.2% uptime",
    github: "https://github.com/meghna/visionlens",
    demo: "#",
    color: "#10B981",
    accentColor: "#6C63FF",
    tags: ["Computer Vision", "API", "Machine Learning"],
  },
  {
    id: "springvault",
    title: "SpringVault",
    subtitle: "Java Microservices Banking Backend",
    description:
      "A high-throughput banking backend built with Java Spring Boot microservices, handling 500K+ daily transactions with sub-50ms response times.",
    longDescription:
      "SpringVault is an enterprise-grade financial backend demonstrating production Java engineering — event-driven architecture, distributed transactions, and bulletproof security.",
    tech: [
      "Java",
      "Spring Boot",
      "Apache Kafka",
      "PostgreSQL",
      "Redis",
      "Docker",
      "JWT",
    ],
    role: "Backend Architect",
    duration: "6 Months",
    challenge:
      "Legacy monolith couldn't scale beyond 100K daily transactions, had single points of failure, and took 20+ minutes to deploy.",
    architecture:
      "Event-driven microservices with Kafka for async communication between Account, Transaction, Notification, and Audit services. Redis caching for hot data, PostgreSQL with read replicas.",
    results:
      "5× throughput improvement, reduced deployment time from 20 min to 2 min, zero downtime deployments.",
    impact: "500K txns/day · <50ms P99 · 5× throughput gain",
    github: "https://github.com/meghna/springvault",
    demo: "#",
    color: "#F59E0B",
    accentColor: "#6C63FF",
    tags: ["Java", "Microservices", "Backend"],
  },
];

// ============================================================
// AI EXPERTISE
// ============================================================

export interface AIExpertise {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: number; // 0-100
  tags: string[];
}

export const aiExpertise: AIExpertise[] = [
  {
    id: "llm",
    title: "LLM Applications",
    description:
      "Building production RAG systems, fine-tuning pipelines, and agentic workflows using Gemini API, GPT-4, and open-source models.",
    icon: "Brain",
    level: 92,
    tags: ["Gemini API", "RAG", "Fine-tuning", "LangChain"],
  },
  {
    id: "agents",
    title: "AI Agents & Automation",
    description:
      "Designing multi-agent systems that autonomously complete complex tasks using tool use, memory, and dynamic planning.",
    icon: "Bot",
    level: 88,
    tags: ["Multi-agent", "Tool use", "Orchestration", "AutoGPT patterns"],
  },
  {
    id: "cv",
    title: "Computer Vision",
    description:
      "Real-time object detection, deepfake identification, and visual content analysis using YOLO, OpenCV, and custom CNN architectures.",
    icon: "Eye",
    level: 85,
    tags: ["YOLO", "OpenCV", "EfficientNet", "Segmentation"],
  },
  {
    id: "deepfake",
    title: "Deepfake Detection",
    description:
      "Specialized in detecting AI-generated media and manipulated content using temporal analysis and forensic AI techniques.",
    icon: "ShieldCheck",
    level: 90,
    tags: ["Media forensics", "CNN", "LSTM", "FaceForensics++"],
  },
  {
    id: "prompt",
    title: "Prompt Engineering",
    description:
      "Advanced prompting techniques: chain-of-thought, few-shot, structured outputs, and adversarial prompt design.",
    icon: "Sparkles",
    level: 95,
    tags: ["Chain-of-thought", "Few-shot", "System prompts", "DSPy"],
  },
  {
    id: "dl",
    title: "Deep Learning",
    description:
      "Training and optimizing neural networks with PyTorch and TensorFlow for classification, generation, and detection tasks.",
    icon: "Network",
    level: 83,
    tags: ["PyTorch", "TensorFlow", "CNNs", "Transformers"],
  },
];

// ============================================================
// SKILLS
// ============================================================

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: { name: string; level: number }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    icon: "Brain",
    color: "#6C63FF",
    skills: [
      { name: "PyTorch", level: 88 },
      { name: "TensorFlow", level: 80 },
      { name: "OpenCV", level: 85 },
      { name: "YOLO", level: 82 },
      { name: "Gemini API", level: 92 },
      { name: "LangChain", level: 85 },
      { name: "Prompt Engineering", level: 95 },
      { name: "AI Agents", level: 88 },
    ],
  },
  {
    title: "Languages",
    icon: "Code",
    color: "#00D4FF",
    skills: [
      { name: "Python", level: 92 },
      { name: "Java", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    title: "Frontend",
    icon: "Monitor",
    color: "#10B981",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 85 },
      { name: "Redux Toolkit", level: 82 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    color: "#F59E0B",
    skills: [
      { name: "Java Spring Boot", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "Django REST", level: 78 },
      { name: "FastAPI", level: 82 },
      { name: "REST APIs", level: 92 },
    ],
  },
  {
    title: "Databases & Cloud",
    icon: "Database",
    color: "#EC4899",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "Redis", level: 78 },
      { name: "Git & GitHub", level: 92 },
      { name: "Docker", level: 72 },
      { name: "System Design", level: 80 },
    ],
  },
  {
    title: "CS Fundamentals",
    icon: "Layers",
    color: "#8B5CF6",
    skills: [
      { name: "DSA", level: 85 },
      { name: "OOP", level: 90 },
      { name: "System Design", level: 80 },
      { name: "Generative AI", level: 88 },
      { name: "Agentic AI", level: 85 },
    ],
  },
];

// ============================================================
// ACHIEVEMENTS
// ============================================================

export const achievements = [
  { value: "9.2", suffix: "", label: "CGPA", description: "Academic excellence" },
  { value: "4", suffix: "×", label: "Hackathon Winner", description: "Competitive coding" },
  { value: "150", suffix: "+", label: "DSA Problems", description: "Problem solving" },
  { value: "3", suffix: "+", label: "AI Products Shipped", description: "Production systems" },
  { value: "500", suffix: "+", label: "Community Members", description: "Tech community led" },
];

// ============================================================
// EDUCATION
// ============================================================

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  highlights: string[];
}

export const education: Education[] = [
  {
    id: "edu-1",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "University Name",
    duration: "2021 — 2025",
    grade: "9.2 CGPA",
    highlights: [
      "Specialized in AI/ML and Distributed Systems",
      "Led the AI/ML student research club",
      "Published paper on deepfake detection techniques",
      "Recipient of academic merit scholarship",
    ],
  },
];

export const certifications = [
  {
    name: "Google AI Essentials",
    issuer: "Google",
    year: "2024",
    icon: "Award",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    year: "2023",
    icon: "Award",
  },
  {
    name: "Java Backend Development",
    issuer: "Oracle",
    year: "2023",
    icon: "Award",
  },
  {
    name: "Prompt Engineering for Developers",
    issuer: "DeepLearning.AI",
    year: "2024",
    icon: "Award",
  },
];

// ============================================================
// MARQUEE ITEMS
// ============================================================
export const marqueeItems = [
  "AI Engineering",
  "LLM Applications",
  "AI Agents",
  "Deepfake Detection",
  "Computer Vision",
  "Full Stack",
  "Java Backend",
  "Gemini API",
  "Prompt Engineering",
  "Agentic AI",
  "Deep Learning",
  "Product Builder",
  "Next.js",
  "Spring Boot",
  "PyTorch",
  "System Design",
];
