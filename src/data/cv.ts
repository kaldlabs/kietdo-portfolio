export type ProjectDomain =
  | "LLM & Agents"
  | "Vision & OCR"
  | "NLP Research"
  | "Infrastructure"

export interface ProjectItem {
  id: string
  title: string
  category: ProjectDomain
  context: string
  hrSummary: string
  impactMetrics: [string, string]
  image?: string
  summary: string
  highlights: string[]
  tech: string[]
  links: { label: string; href: string }[]
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  projects: {
    name: string
    href?: string
    bullets: string[]
  }[]
}

export const PROFILE = {
  name: "Do Ly Anh Kiet",
  shortName: "Kiet Do",
  role: "AI Engineer",
  company: "AILOGY",
  location: "Ho Chi Minh City, Vietnam",
  headline:
    "Engineering LLM agents, grounded RAG pipelines, and applied deep learning systems.",
  bio: "AI Engineer specializing in multi-tenant document intelligence, OCR for degraded records, and multilingual NLP. First-author researcher published in IEEE Access (SJR Q1, 2025).",
  email: "kietdo14.it@gmail.com",
  linkedin: "https://www.linkedin.com/in/kiet-do-715a8b28b/",
  github: "https://github.com/kaldlabs",
  portfolio: "https://kaldlabs.github.io/kietdo-portfolio/",
  english: "IELTS 6.0",
} as const

export const PUBLICATION = {
  code: "[J1]",
  authors: "D. Ly Anh Kiet et al.",
  title:
    "VietJobs-37K and VieJobBERT: A Vietnamese Multi-Label Occupation Classification Dataset and Multi-Seed PhoBERT-v2 Reference Benchmark",
  venue: "IEEE Access",
  volume: "vol. 14, pp. 119006–119026",
  year: "2026",
  badge: "First Author · SJR Q1 (2025)",
  doi: "https://doi.org/10.1109/ACCESS.2026.3718998",
  github: "https://github.com/kaldlabs/VieJobBERT",
  contribution:
    "Developed a dataset of 37,274 Vietnamese job postings with 60 occupation labels and a six-seed PhoBERT-v2 reference benchmark for multi-label occupation classification.",
  stats: [
    { label: "Job Postings", value: "37,274" },
    { label: "Occupation Labels", value: "60" },
    { label: "PhoBERT-v2 Seeds", value: "6-seed" },
    { label: "Journal Rank", value: "SJR Q1" },
  ],
} as const

export const IEEE_BIBTEX = `@article{kiet2026viejobbert,
  author  = {Do, Ly Anh Kiet and others},
  title   = {${PUBLICATION.title}},
  journal = {${PUBLICATION.venue}},
  year    = {${PUBLICATION.year}},
  volume  = {14},
  pages   = {119006--119026},
  doi     = {10.1109/ACCESS.2026.3718998}
}`

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "AILOGY",
    role: "AI Engineer (Full-time)",
    period: "Mar 2026 – Present",
    location: "Ho Chi Minh City, Vietnam",
    projects: [
      {
        name: "Ofivi — Office Intelligence Platform",
        href: "https://ofivi.com",
        bullets: [
          "Document RAG core (200+ users): OCR + Qdrant hybrid search with inline source citations.",
          "LLM agent (NestJS, Vercel AI SDK): generates docs, formula sheets & PPTX; SGLang/vLLM Qwen fallback.",
        ],
      },
      {
        name: "OCR for Handwritten & Degraded Records",
        href: "#work:degraded-ocr",
        bullets: [
          "VLM OCR + LLM verification extracting 186-field schemas from skewed/handwritten dossiers.",
          "Block-level bbox correction workspace converting human edits into verified training pairs.",
        ],
      },
    ],
  },
  {
    company: "Advanced Technology & Equipment Co., Ltd.",
    role: "Software Development Engineer (Part-time)",
    period: "Oct 2024 – Apr 2025",
    location: "Remote",
    projects: [
      {
        name: "Data Automation & Computer Vision",
        href: "https://github.com/Kyo104/ScrapingTaxData",
        bullets: [
          "Python/Selenium tax & e-invoice crawler exporting to PostgreSQL/Excel via Docker & Jenkins.",
          "YOLOv8/OpenCV object, license-plate & video anomaly detection with a Flask review UI.",
        ],
      },
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: "ofivi",
    title: "Ofivi — Office Intelligence Platform",
    category: "LLM & Agents",
    context: "AILOGY · 200+ Users",
    hrSummary:
      "Enterprise AI workspace turning company files into cited answers and editable reports, sheets, and slides.",
    impactMetrics: ["200+ Active Users", "Qdrant Hybrid RAG"],
    summary:
      "Multi-tenant office AI suite with grounded Qdrant hybrid retrieval, source citations, and an LLM agent generating editable reports, formula sheets, and PPTX decks.",
    highlights: [
      "Hybrid keyword–semantic retrieval via Qdrant with inline passage citations",
      "Streaming tool-calling agent across docs, sheets, and python-pptx slides",
      "Automatic fallback to self-hosted Qwen on SGLang/vLLM",
    ],
    tech: ["NestJS", "Next.js", "Vercel AI SDK", "Qdrant", "SGLang/vLLM"],
    links: [{ label: "Visit Ofivi", href: "https://ofivi.com" }],
  },
  {
    id: "turnip-english",
    title: "TurnipEnglish — Multi-Agent AI Coach",
    category: "LLM & Agents",
    context: "LangGraph · RAG",
    hrSummary:
      "Multi-agent English learning platform orchestrating Tutor, Roleplay, Assessor & Planner agents with 3-tier memory and YouTube course generation.",
    impactMetrics: ["LangGraph Router", "L1–L3 Memory + RAG"],
    summary:
      "Full-stack AI language learning system routing prompts through safety guardrails, semantic cache, and zero-shot intent classification across Tutor, Roleplay, Assessor, and Planner agents backed by ChromaDB and faster-whisper.",
    highlights: [
      "LangGraph StateGraph orchestrating toxic-bert guardrails, semantic cache (0.92), and DistilBERT MNLI routing",
      "Three-tier memory architecture: TTL working cache (L1), SQLite episodic history (L2), and ChromaDB + BAAI/bge-m3 semantic RAG (L3)",
      "Automated YouTube course generator with faster-whisper ASR, FastAPI SSE streaming, and Next.js 16 workspace",
    ],
    tech: ["LangGraph", "FastAPI", "ChromaDB", "Ollama", "Next.js"],
    links: [
      { label: "GitHub", href: "https://github.com/kaldlabs/TurnipEnglish" },
    ],
  },
  {
    id: "viejobbert",
    title: "VietJobs-37K & VieJobBERT",
    category: "NLP Research",
    context: "IEEE Access · Q1",
    hrSummary:
      "Published first-author Q1 NLP dataset & PhoBERT-v2 benchmark classifying 37K+ Vietnamese job postings.",
    impactMetrics: ["37,274 Job Postings", "IEEE Access Q1"],
    summary:
      "Vietnamese multi-label occupation classification dataset of 37,274 job postings across 60 labels paired with a six-seed PhoBERT-v2 reference benchmark.",
    highlights: [
      "Published in IEEE Access, vol. 14, pp. 119006–119026 (2026)",
      "37,274 curated Vietnamese job postings · 60 occupation labels",
      "Reproducible 6-seed PhoBERT-v2 benchmark",
    ],
    tech: ["PyTorch", "Hugging Face", "PhoBERT-v2", "NLP"],
    links: [
      { label: "Read Paper", href: "https://doi.org/10.1109/ACCESS.2026.3718998" },
      { label: "GitHub", href: "https://github.com/kaldlabs/VieJobBERT" },
    ],
  },
  {
    id: "degraded-ocr",
    title: "Handwritten & Degraded OCR Pipeline",
    category: "Vision & OCR",
    context: "AILOGY · 186 Fields",
    hrSummary:
      "Automated VLM + LLM pipeline extracting 186 structured fields from handwritten, skewed cadastral scans.",
    impactMetrics: ["186-Field Schema", "Human-in-the-Loop QA"],
    summary:
      "End-to-end VLM + LLM post-review pipeline for handwritten and low-quality personnel/cadastral dossiers with a block-level human correction workspace.",
    highlights: [
      "Handles rotated scans, handwriting, and dense cadastral tables",
      "186-field land-certificate extraction schema with LLM verification",
      "Block-level bbox edit/merge workspace producing clean training pairs",
    ],
    tech: ["VLM OCR", "LLM Review", "Python", "BBox UI"],
    links: [{ label: "Role Details", href: "#experience" }],
  },
  {
    id: "brain-mri",
    title: "Brain MRI Tumor Classifier",
    category: "Vision & OCR",
    context: "99.4% Test Acc",
    hrSummary:
      "Deep learning medical web app classifying 4 brain tumor types with 99.4% accuracy on 656 test scans.",
    impactMetrics: ["99.4% Accuracy", "656 MRI Scans"],
    image: "/images/mockup/brain_tumor_detection_mockup.png",
    summary:
      "Fine-tuned Xception convolutional network with transfer learning for four-class brain MRI tumor classification, reaching 99.4% test accuracy on 656 held-out scans.",
    highlights: [
      "99.4% test accuracy across 656 held-out MRI scans",
      "Transfer learning with Xception & augmented medical imaging pipeline",
      "Full-stack React + Flask inference app & published Kaggle notebook",
    ],
    tech: ["TensorFlow", "Xception", "React", "Flask"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaldlabs/DeepLearning-BrainTumor-Classifier",
      },
      {
        label: "Kaggle",
        href: "https://www.kaggle.com/code/kietdo104/xception-finetuned-brainmritumor-classifier",
      },
    ],
  },
  {
    id: "sentiment-nlp",
    title: "Multilingual Sentiment Platform",
    category: "NLP Research",
    context: "Comparative NLP",
    hrSummary:
      "Unified NLP analytics dashboard comparing ViSoBERT, ELECTRA, and RoBERTa on news and social text.",
    impactMetrics: ["3 Transformer Models", "Unified Inference"],
    image: "/images/mockup/ai_sentiment_analysis_mockup.png",
    summary:
      "Comparative NLP pipeline benchmarking ViSoBERT, ELECTRA, and RoBERTa for multilingual three-class sentiment analysis of news and social-media text.",
    highlights: [
      "Standardized preprocessing & inference interfaces across 3 transformer backbones",
      "Controlled multi-model evaluation on news and social text",
    ],
    tech: ["ViSoBERT", "ELECTRA", "RoBERTa", "Python"],
    links: [{ label: "GitHub", href: "https://github.com/kaldlabs" }],
  },
  {
    id: "huit-gpu",
    title: "On-Premise GPU Server for AI Teaching",
    category: "Infrastructure",
    context: "Freelance · HUIT",
    hrSummary:
      "Deployed dual-NVIDIA A2 Proxmox virtualization and isolated multi-user GPU JupyterHub for university labs.",
    impactMetrics: ["2× NVIDIA A2", "Proxmox + JupyterHub"],
    summary:
      "Provisioned a Dell PowerEdge R750 (2× NVIDIA A2) on Proxmox VE with GPU passthrough to teaching and research VMs plus multi-user JupyterHub.",
    highlights: [
      "Proxmox VE virtualization with dedicated NVIDIA A2 GPU passthrough",
      "Multi-user JupyterHub giving each student an isolated GPU JupyterLab container",
    ],
    tech: ["Proxmox VE", "CUDA", "JupyterHub", "Docker"],
    links: [{ label: "Contact", href: "mailto:kietdo14.it@gmail.com" }],
  },
  {
    id: "tax-scraper",
    title: "Automated Tax & Vision Pipeline",
    category: "Infrastructure",
    context: "ATEC · Part-time",
    hrSummary:
      "Automated Selenium/Jenkins data crawlers alongside YOLOv8 license-plate & anomaly detection workflows.",
    impactMetrics: ["YOLOv8 + OpenCV", "CI-Scheduled ETL"],
    summary:
      "Scheduled Python/Selenium crawler for Vietnamese tax, e-invoice, and social-insurance records alongside YOLOv8/OpenCV detection workflows.",
    highlights: [
      "Docker, Jenkins, and cron pipelines exporting to Excel/PostgreSQL",
      "YOLOv8 license-plate recognition and video anomaly detection with Flask UI",
    ],
    tech: ["Python", "YOLOv8", "Selenium", "PostgreSQL"],
    links: [
      { label: "GitHub", href: "https://github.com/Kyo104/ScrapingTaxData" },
    ],
  },
]

export const SKILL_GROUPS = [
  {
    title: "Programming",
    items: ["Python", "TypeScript / JavaScript", "SQL", "Java"],
  },
  {
    title: "AI & Machine Learning",
    items: ["PyTorch", "TensorFlow", "Hugging Face", "scikit-learn", "OpenCV"],
  },
  {
    title: "AI Specializations",
    items: [
      "LLM Agents & Tool Calling",
      "Hybrid RAG",
      "VLM / Degraded OCR",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    title: "Application Development",
    items: [
      "NestJS",
      "Next.js",
      "React",
      "React Native / Expo",
      "FastAPI",
      "REST APIs",
    ],
  },
  {
    title: "Data & Deployment",
    items: [
      "PostgreSQL",
      "Qdrant",
      "S3 / MinIO",
      "vLLM",
      "Docker",
      "Linux",
      "CUDA",
      "MLflow",
      "Proxmox VE",
      "JupyterHub",
    ],
  },
] as const

export const EDUCATION = {
  degree: "Bachelor of Information Technology — Data Science",
  university: "Van Lang University",
  period: "Oct 2022 – Aug 2026",
  gpa: "3.2 / 4.0",
  activities: ["HCMC AI Challenge 2025", "Vietnam Student Olympiad 2025"],
  english: "IELTS 6.0",
} as const
