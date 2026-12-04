import { Project, Experience, LeadershipItem } from '../types';

export const PERSONAL_INFO = {
  name: "Mohamad Hariz Rafie Bin Abd Rahim",
  preferredName: "Hariz Rafie",
  title: "AI & Machine Learning Engineer",
  tagline: "Fine-tuning Protein Language Models (ESM-2 / Eleuthia-v3: 0.931 AUC), Architecting Local-First Agentic LLMs, and Deploying Edge Predictive Telemetry.",
  location: "Raub, Pahang / Kuala Lumpur, Malaysia",
  internshipWindow: "15 March 2027 – 18 June 2027",
  internshipStatus: "Actively Seeking AI/ML Engineering Internship (2027)",
  email: "harizrafie86@gmail.com",
  altEmail: "2025178453@student.uitm.edu.my",
  phone: "+60 11-2574 3013",
  github: "https://github.com/RizFie",
  linkedin: "https://linkedin.com/in/harizrafie", // standardized link
  degree: {
    title: "Bachelor of Information Systems (Hons.) Intelligent Systems Engineering (CDCS259)",
    institution: "Universiti Teknologi MARA (UiTM) Cawangan Kedah",
    expectedGrad: "July 2027",
    cgpa: "3.86 / 4.00",
    honors: "Continuous Dean's List Awardee"
  },
  diploma: {
    title: "Diploma of Computer Science (CDCS110)",
    institution: "Universiti Teknologi MARA (UiTM) Cawangan Pahang Kampus Raub",
    gradDate: "February 2025",
    cgpa: "3.74 / 4.00",
    honors: "Vice Chancellor's Awardee"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "eleuthia",
    title: "Eleuthia-v3",
    subtitle: "State-of-the-Art Amino Acid Mutation Pathogenicity Prediction via Explicit Substitution Inductive Bias & ESM-2 Transformer",
    category: "Bioinformatics & DL",
    status: "Final Year Project | Published on Hugging Face",
    timeline: "March 2026 – March 2027",
    context: "Final Year Project | UiTM Kedah | Published: RizFie/Eleuthia-v3",
    problem: "Accurately classifying cancer missense mutations from sequence data alone. In early iterations (v1), the model only received mutated sequence without knowing which residue mutated (71.2% accuracy). In v2, feeding two 500-residue windows (wild-type and mutant) failed (70.3% accuracy, 0.744 AUC) because ESM-2's rotary embeddings (RoPE) lack segment embeddings, forcing a 35M model to match residues 500 tokens apart across a single separator.",
    architecture: [
      "Engineered Eleuthia-v3 input formulation: `<cls> [wt_aa] [mut_aa] <eos> [500-residue mutant window] <eos>`, passing the exact substitution pair directly as an explicit inductive bias alongside the surrounding 500-residue context window.",
      "Trained Meta ESM-2 35M backbone (facebook/esm2_t12_35M_UR50D, 12 layers) with AutoModelForSequenceClassification on first token (<cls>) using PyTorch FP16 and Focal Loss (alpha=0.25, gamma=2.0).",
      "Rigorous data cleaning: curated 11,454 raw variants from EBI Proteins API, filtered 2,940 stop codons (*), resolved duplicate variants/conflicting labels, and matched wild-types to UniProt to yield 8,340 clean rows.",
      "Empirical benchmark on 2,107 identical clean test rows: achieved 86.6% accuracy, 0.931 ROC-AUC, 0.857 Macro F1, and 0.715 MCC, dramatically outperforming v1 (71.2% acc, 0.783 AUC) and v2 (70.3% acc, 0.744 AUC).",
      "Control validation against extreme substitution lookups: outperformed pure memorization baselines by +10.4% accuracy on non-extreme variants, proving true utilization of biological sequence context."
    ],
    keyDecisions: [
      "v1 to v2 Failure Analysis: Feeding two 500-residue windows (v2) forced the 35M model to match residues 500 tokens apart. Without segment embeddings in ESM-2, the model degraded from 0.783 to 0.744 AUC.",
      "v2 to v3 Breakthrough: Decoupling substitution letters into a 2-token prefix (<cls> WT MUT <eos>) while keeping a centered 500-residue mutant window halved input length to ~505 tokens and skyrocketed AUC from 0.744 to 0.931.",
      "Focal Loss over Standard Cross-Entropy: Focal loss (gamma=2.0, alpha=0.25) focused training gradient dynamics on hard-to-classify borderline benign/pathogenic variants, improving Macro F1 to 0.857."
    ],
    metrics: [
      { label: "ROC-AUC", value: "0.931", detail: "vs 0.783 v1, 0.744 v2" },
      { label: "Test Accuracy", value: "86.6%", detail: "2,107 clean test rows" },
      { label: "Macro F1 / MCC", value: "0.857 / 0.715", detail: "Balanced Acc: 85.9%" },
      { label: "Model Architecture", value: "ESM-2 35M", detail: "facebook/esm2_t12_35M" }
    ],
    tags: ["PyTorch", "Meta ESM-2", "Eleuthia-v3", "Bioinformatics", "Transformers", "Focal Loss", "Hugging Face", "Sequence Modeling"],
    githubUrl: "https://huggingface.co/RizFie/Eleuthia-v3",
    image: "eleuthia.png",
    imageAlt: "Eleuthia-v3 clinical web interface displaying amino acid sequence input and pathogenic classification output",
    imageCaption: "Eleuthia-v3 Clinical Web Interface — Sub-second variant pathogenicity inference",
    imageTheme: "light",
    demoAvailable: true,
    featured: true,
    isPrivate: true,
    privateReason: "Model training notebooks and system source code are withheld per Final Year Project confidentiality policy. However, the trained model is publicly available on Hugging Face."
  },
  {
    id: "athena",
    title: "Athena",
    subtitle: "Local-First Autonomous Research Agent with Dynamic Schema & Strict Context Trimming",
    category: "Local Agentic AI",
    status: "Personal Project",
    timeline: "October 2026",
    context: "Autonomous Local Inference & Web Scraping Engine",
    problem: "Cloud-hosted agentic frameworks incur high token latency, recurring API costs, and privacy exposure. Running agentic workflows on standard 16GB RAM laptop hardware without dedicated GPUs requires aggressive context budget controls and prompt character trimming to prevent KV-cache explosion.",
    architecture: [
      "Built a local-first Python research engine driving a 4B/8B Qwen3 model via Ollama entirely on a CPU-only 16GB RAM laptop.",
      "Engineered dynamic-schema planning pipeline with prompt engineering to guarantee 100% valid JSON-structured output.",
      "Implemented RAG-style keyword-window context trimming: scraped raw HTML via curl_cffi, bypassed anti-bot gates, and extracted dense keyword windows, capping prompt budgets under fixed character thresholds.",
      "Integrated SQLite local persistence for autonomous multi-step extraction (e.g., job postings, GPU market telemetry, academic preprints)."
    ],
    keyDecisions: [
      "Why Qwen3 4B GGUF Q4_K_M: Provides the optimal Pareto frontier between reasoning accuracy and CPU generation speed (~12-14 tokens/sec on 16GB RAM), avoiding 8B swap thrashing.",
      "Keyword-Window Trimming vs Vector Embeddings: Raw text windowing around target keywords cuts prompt lengths by 78% without the overhead of building an in-memory vector index for one-shot web extractions."
    ],
    metrics: [
      { label: "Hardware Footprint", value: "CPU Only", detail: "16GB RAM Laptop" },
      { label: "Inference Engine", value: "Ollama / GGUF", detail: "Qwen3 4B Q4_K_M" },
      { label: "Prompt Reduction", value: "~78%", detail: "Keyword-Window Trimming" },
      { label: "API Cost", value: "$0.00", detail: "100% Local Inference" }
    ],
    tags: ["Python", "Ollama", "Qwen3", "Local LLMs", "Tool Routing", "JSON Schema", "curl_cffi", "SQLite"],
    githubUrl: "https://github.com/RizFie/ATHENA",
    image: "athena.png",
    imageAlt: "Athena local-first autonomous research agent running in Command Prompt showing thought trace and tool routing",
    imageCaption: "Athena CLI Runtime — Autonomous local Qwen3 thought & tool-routing trace",
    imageTheme: "dark",
    featured: false
  },
  {
    id: "nyahmuk",
    title: "NyahMuk",
    subtitle: "Prevent and Predict Mosquitoes Breeding Sites with Computer Vision & Spatial Risk Forecasting",
    category: "Edge & Computer Vision",
    status: "Hackathon Project",
    timeline: "October 2026",
    context: "Sime Darby Property Township of Tomorrow University Hackathon 2026",
    problem: "Urban dengue outbreaks require rapid localized detection of stagnant water and breeding micro-environments before larva maturation cycles conclude (typically 7-10 days).",
    architecture: [
      "Integrated computer vision (YOLO) detection models with a Python FastAPI backend for automated identification of standing water receptacles.",
      "Architected a responsive Next.js application featuring an interactive GIS risk heatmap, 7-day spatial forecast slider, and geotagged CCTV snapshot report ingestion.",
      "Designed standardized REST API contracts to synchronize localized grid-cell danger indices based on weather variables and verified camera submissions."
    ],
    keyDecisions: [
      "Decoupled FastAPI Computer Vision pipeline from Next.js client to allow asynchronous inference queues without blocking client map rendering.",
      "Grid-cell discretization over raw point clouds to provide township municipal inspectors actionable zonal priority queues."
    ],
    metrics: [
      { label: "Event", value: "Hackathon 2026", detail: "Township of Tomorrow" },
      { label: "CV Model", value: "YOLO", detail: "Object Detection" },
      { label: "Forecast Window", value: "7 Days", detail: "Predictive Slider" },
      { label: "Stack", value: "FastAPI + Next.js", detail: "Interactive GIS" }
    ],
    tags: ["Computer Vision", "YOLO", "FastAPI", "Next.js", "Python", "GIS Mapping", "Predictive Analytics"],
    githubUrl: "https://github.com/RizFie/NyahMuk",
    image: "NyahMuk.png",
    imageAlt: "NyahMuk: Predict and Prevent Mosquito Outbreak system dashboard",
    imageCaption: "NyahMuk running as a web system",
    imageTheme: "dark",
    featured: false
  },
  {
    id: "smart-aeration",
    title: "Smart Aeration System",
    subtitle: "Predictive Edge IoT & Cloud Telemetry with Real-Time Thermal Slope Forecasting",
    category: "Edge & Computer Vision",
    status: "Academic Engineering Project",
    timeline: "August 2026",
    context: "ITT569 Internet of Things Course Project",
    problem: "Aquaculture water temperature surges cause sudden oxygen depletion. Reactive cooling after critical temperature crossings leads to thermal shock and aquatic mortality.",
    architecture: [
      "Engineered an end-to-end microcontroller solution using ESP32 (esp32doit-devkit-v1), DS18B20 OneWire digital temperature sensor, SSD1306 OLED, and relay actuation.",
      "Developed an onboard rolling-window linear regression algorithm to compute real-time rate of temperature increase (dT/dt).",
      "Triggered pre-emptive pump and aerator relay activation minutes before critical safety thresholds were reached.",
      "Streamed live sensor telemetry, regression slopes, and actuation events over WiFi/HTTP to Firebase Realtime Database with a Next.js 16 / React 19 monitoring dashboard."
    ],
    keyDecisions: [
      "Rolling Regression on Edge vs Cloud Compute: Running the lightweight linear regression directly on the ESP32 ensures zero-latency failsafe actuation even during intermittent WiFi outages.",
      "DS18B20 OneWire protocol enabled daisy-chained high-precision digital readings with CRC verification against electrical noise."
    ],
    metrics: [
      { label: "Microcontroller", value: "ESP32", detail: "PlatformIO / C++" },
      { label: "Sensor Accuracy", value: "±0.5°C", detail: "DS18B20 12-bit" },
      { label: "Actuation Model", value: "Proactive", detail: "Rolling Slope Regression" },
      { label: "Telemetry", value: "Firebase RTDB", detail: "Next.js 16 Dashboard" }
    ],
    tags: ["ESP32", "C/C++", "PlatformIO", "Edge ML", "Linear Regression", "Firebase", "Next.js 16", "IoT"],
    githubUrl: "https://github.com/RizFie/Smart_Aeration_System",
    featured: false
  },
  {
    id: "aetherhr",
    title: "AetherHR",
    subtitle: "Enterprise Agentic HR Platform with Multi-Jurisdiction RAG & Workflow Synthesis",
    category: "Enterprise & NLP",
    status: "Hackathon Project",
    timeline: "2026",
    context: "Deriv AI Hackathon 2026 | Team 076",
    problem: "Cross-border HR operations across Malaysia, Singapore, and Hong Kong face complex, shifting labor laws and cumbersome document generation cycles.",
    architecture: [
      "Built a RAG assistant using LangChain and LangGraph paired with Gemini 2.5 Flash and HuggingFace BGE embeddings in ChromaDB.",
      "Ingested multi-national statutory labor acts and company SOPs for grounded, hallucination-resistant policy Q&A.",
      "Created agentic pipelines for automated drafting of offer letters, NDAs, and employment contracts with strict Pydantic validation and Prisma/PostgreSQL storage."
    ],
    keyDecisions: [
      "LangGraph State Machine over Single-turn Prompting: Allows cyclic validation passes where generated contracts are cross-referenced against statutory clause constraints before returning to the user.",
      "HuggingFace BGE Embeddings: Superior retrieval precision on dense legal text paragraphs compared to generic text embeddings."
    ],
    metrics: [
      { label: "Jurisdictions", value: "MY / SG / HK", detail: "Labor Law Grounding" },
      { label: "Framework", value: "LangGraph", detail: "Cyclic State Machine" },
      { label: "LLM & Vector DB", value: "Gemini + Chroma", detail: "BGE Embeddings" },
      { label: "Validation", value: "Pydantic + Prisma", detail: "Type-Safe Generation" }
    ],
    tags: ["LangChain", "LangGraph", "Gemini 2.5 Flash", "RAG", "ChromaDB", "FastAPI", "Next.js", "PostgreSQL"],
    isPrivate: false,
    privateReason: "Deriv AI Hackathon Team 076 repository; architecture available for technical interview review.",
    featured: false,
    githubUrl: "https://github.com/JSLee0920/deriv-ai-hackathon-hr",
    image: "aetherhr.png",
    imageAlt: "AI Assistant page of AetherHR system.",
    imageCaption: "The AI Assistant page of AetherHR that may help with HR questions.",
    imageTheme: "dark"
  },
  {
    id: "genetic-sentiment",
    title: "Genetic Algorithm Optimization & Grab App NLP Analytics",
    subtitle: "Evolutionary Computing & Benchmarked Multi-Classifier Sentiment Pipelines",
    category: "Bioinformatics & DL",
    status: "Academic Engineering Project",
    timeline: "August 2026",
    context: "ISP611 Optimization Algorithms & ISP610 Business Data Analytics",
    problem: "Complex control parameter tuning (e.g. PID gains) presents non-convex optimization spaces where gradient descent stalls, while customer sentiment analytics requires systematic NLP feature engineering.",
    architecture: [
      "Built a complete Genetic Algorithm from scratch in Python/Jupyter implementing population initialization, roulette wheel / tournament selection, two-point crossover, and adaptive mutation rates.",
      "Engineered an NLP text-mining pipeline on 1,200 Google Play Store Grab app reviews in RapidMiner AI Studio.",
      "Benchmarked Naive Bayes, Linear Support Vector Machines (SVM), and Random Forest (100 trees) using 10-fold cross-validation with pruned TF-IDF and Porter stemming."
    ],
    keyDecisions: [
      "Adaptive Mutation Decay: Gradually lowering mutation probability over successive generations prevented premature convergence while fine-tuning near the global fitness peak.",
      "Pruned TF-IDF: Removed extreme sparse terms to reduce dimensionality and mitigate SVM kernel overfitting on noisy short-text reviews."
    ],
    metrics: [
      { label: "Dataset", value: "1,200 Reviews", detail: "Google Play Store" },
      { label: "Validation", value: "10-Fold CV", detail: "Statistical Rigor" },
      { label: "Algorithms", value: "GA + SVM + RF", detail: "Benchmarked Pipeline" },
      { label: "Tools", value: "Python + RapidMiner", detail: "Scikit-learn" }
    ],
    tags: ["Python", "Genetic Algorithms", "Evolutionary Computing", "NLP", "RapidMiner", "SVM", "Random Forest"],
    extraLinks: [
      { label: "Genetic Algorithm Repo", url: "https://github.com/RizFie/genetic_algorithm" },
      { label: "Grab NLP Sentiment Repo", url: "https://github.com/RizFie/Grab-App-Sentiment-Analysis" }
    ],
    featured: false,
    image: "rapidminergrab.png",
    imageCaption: "RapidMiner/Altair AI Studio Sentiment Analysis Workflow for Grab App from PlayStore.",
    imageTheme: "dark"
  },
  {
    id: "whatsapp-rag",
    title: "WhatsApp Enterprise RAG AI Agent",
    subtitle: "Automated Document Ingestion Pipeline & SOP Retrieval System",
    category: "Enterprise & NLP",
    status: "Freelance Project",
    timeline: "August 2025",
    context: "Production Client Deployment",
    problem: "Internal staff spent hours manually looking up company standard operating procedures (SOPs) buried in unstructured PDF manuals.",
    architecture: [
      "Architected an automated document ingestion pipeline using n8n workflow automation to ingest PDFs from Google Drive.",
      "Sanitized text chunks, generated OpenAI vector embeddings (text-embedding-3-small), and stored vectors in Airtable for semantic search.",
      "Connected the retrieval pipeline to WhatsApp Business API to deliver contextual, hallucination-resistant policy answers directly to field staff."
    ],
    keyDecisions: [
      "n8n Orchestration: Allowed seamless visual debugging of webhook triggers and automatic retry logic on network timeouts without running continuous custom daemon servers.",
      "Chunk Sanitization: Removed recurring header/footer noise prior to vectorization, boosting top-3 cosine similarity retrieval accuracy."
    ],
    metrics: [
      { label: "Channel", value: "WhatsApp API", detail: "Instant Mobile Access" },
      { label: "Orchestration", value: "n8n", detail: "Automated Webhooks" },
      { label: "Embeddings", value: "OpenAI v3", detail: "text-embedding-3-small" },
      { label: "Data Sink", value: "Airtable Vectors", detail: "Synchronized Store" }
    ],
    tags: ["n8n", "RAG", "OpenAI Embeddings", "WhatsApp API", "Workflow Automation", "Airtable"],
    featured: false,
    githubUrl: "https://github.com/RizFie/n8n-WhatsApp-Enterprise-RAG-AI-Agent",
    image: "whatsapprag.png",
    imageCaption: "n8n workflow for Whatsapp RAG AI Agent.",
    imageTheme: "light"
  }
];

export const WORK_EXPERIENCE: Experience[] = [
  {
    role: "Information Technology Intern",
    organization: "Majlis Daerah Raub (Raub District Council)",
    location: "Raub, Pahang (On-site)",
    period: "Sep 2024 – Feb 2025",
    type: "Industry Internship (6 Months)",
    achievements: [
      "Full-Stack System Development: Designed, engineered, and deployed a production web-based Room Booking System (Room-booking-app) using Next.js and TypeScript, establishing a conflict-free reservation workflow across municipal departments.",
      "Workflow & Document Automation: Engineered automated approval pipelines for staff Out-of-State travel forms and event e-attendance using Google Forms, linked Google Sheets, and Autocrat extension, routing approved PDF documents to staff emails and slashing paper and administrative turnaround times.",
      "AI & Digital Upskilling: Assisted the IT division in facilitating a 2-day 'Canva and AI' Graphic Design Course for municipal personnel, introducing modern generative AI workflows and producing official multimedia assets.",
      "IT Infrastructure: Diagnosed and resolved ad-hoc staff network connectivity issues, hardware maintenance, and technical conference room setups."
    ],
    technologies: ["Next.js", "TypeScript", "React", "Google Workspace Automation", "Autocrat", "Generative AI", "Network Troubleshooting"]
  }
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    title: "Project Leader — SULAM: MAIN 2.0 Kedah Digital Festival 2026",
    organization: "UiTM Kedah in collaboration with Penang Science Cluster (PSC)",
    period: "Apr 2026 – Sep 2026",
    featured: true,
    description: "Directed cross-functional student committees (Protocol, Treasury, Sponsorship & Publicity) to execute a flagship regional technology festival at UiTM Kedah.",
    photos: [
      {
        src: "sulam_1.jpg",
        alt: "Full hall group photo with VIPs, participants, and exhibitors at SULAM: MAIN 2.0 Kedah Digital Festival 2026",
        caption: "State-level turnout — Kedah Digital Festival 2026 main hall",
        objectPosition: "center 58%"
      },
      {
        src: "sulam_2.JPG",
        alt: "Hariz Rafie leading a live interactive STEM demonstration during Kedah Digital Festival 2026",
        caption: "On-stage STEM showcase with Penang Science Cluster",
        objectPosition: "center 28%"
      }
    ],
    highlights: [
      "Led the entire course cohort in orchestrating a state-level technology festival.",
      "Partnered directly with Penang Science Cluster (PSC) as the primary organizing body.",
      "Coordinated interactive workshops and technology exhibitions for regional youth and community attendees."
    ]
  },
  {
    title: "Vice President — COSMIC Club (2025/2026 Session)",
    organization: "Community of Software Engineers and Mathematicians in Computing (COSMIC)",
    period: "2025 – 2026",
    description: "Co-led the official Intelligent Systems Engineering academic student association at UiTM Kedah.",
    highlights: [
      "Formulated club strategic direction in alignment with academic faculty advisors.",
      "Executed flagship developmental programs including academic support initiatives (Final Boost) and community sports engagements (X-RUN).",
      "Mentored junior undergraduates in programming foundations and computational thinking."
    ]
  },
  {
    title: "Hackathon Competitor & Competitive Programmer",
    organization: "Deriv AI Hackathon, Sime Darby Property Hackathon & ProSolve National 2025",
    period: "2025 – 2026",
    description: "Represented university in high-intensity artificial intelligence and competitive algorithmic problem-solving contests.",
    highlights: [
      "Deriv AI Hackathon 2026: Built AetherHR with LangGraph multi-agent legal workflows (Team 076).",
      "Sime Darby Property Township of Tomorrow Hackathon: Built NyahMuk predictive mosquito risk platform with YOLO CV.",
      "ProSolve National 2025: Competed with Team Click&Bait, organized by the Artificial Intelligence Society of UiTM Shah Alam."
    ]
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "AI & Machine Learning",
    description: "Deep learning pipelines, model fine-tuning, sequence modeling, and agentic workflows.",
    skills: [
      "PyTorch",
      "Protein Language Models (Meta ESM-2 / Eleuthia-v3)",
      "Evolutionary & Genetic Algorithms",
      "NLP & Sentiment Analysis",
      "Local LLM Inference (Qwen3 GGUF / Ollama)",
      "LangChain & LangGraph",
      "Transformer Fundamentals (Embeddings, Attention, Positional Encoding)",
      "Hugging Face",
      "WEKA & RapidMiner"
    ]
  },
  {
    category: "Embedded Systems & Edge IoT",
    description: "Physical computing, sensor telemetry, edge regression, and real-time actuators.",
    skills: [
      "ESP32 (esp32doit-devkit-v1)",
      "PlatformIO & Arduino C/C++",
      "DS18B20 OneWire Protocol",
      "Relay Actuation & SSD1306 OLED",
      "WiFi / HTTPClient Telemetry",
      "Firebase Realtime Database",
      "Edge Rolling-Window Regression"
    ]
  },
  {
    category: "Full-Stack Web & Automation",
    description: "Production web applications, typed APIs, and scalable document pipelines.",
    skills: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript & JavaScript",
      "Tailwind CSS 4",
      "FastAPI & Python",
      "SQL & PostgreSQL / Prisma",
      "Google Workspace Automation",
      "n8n Workflow Engine"
    ]
  },
  {
    category: "Data Science & Dev Tools",
    description: "Scientific computing, version control, and Unix toolchains.",
    skills: [
      "Pandas & NumPy",
      "Jupyter Notebooks",
      "Git & GitHub",
      "Linux / Bash CLI",
      "Scikit-learn",
      "AI-Assisted Dev Tools (GitHub Copilot)",
      "Tableau"
    ]
  }
];
