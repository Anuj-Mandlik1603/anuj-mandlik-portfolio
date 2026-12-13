export type ProjectCategoryFilter =
  | "All"
  | "AI & GenAI"
  | "AutoML & Research"
  | "ML & Monitoring";

export interface WorkflowStep {
  id: string;
  label: string;
  title: string;
  detail: string;
  artifacts?: string[];
}

export interface ProjectCaseStudy {
  slug: "autoinsight-ai" | "automl-model-comparator" | "failureguardai";
  title: string;
  fullName: string;
  shortTagline: string;
  period: string;
  category: string;
  filterCategory: Exclude<ProjectCategoryFilter, "All">;
  status: string;
  summary: string;
  problemStatement: string;
  proposedSolution: string;
  techStack: string[];
  features: string[];
  workflowTitle: string;
  workflowDisclaimer: string;
  workflowSteps: WorkflowStep[];
  technicalModules: {
    name: string;
    purpose: string;
  }[];
  visualKind: "bi-dashboard" | "automl-matrix" | "telemetry-monitor";
  visualCaption: string;
  githubUrl?: string;
  githubLabel?: string;
  publicationUrl?: string;
  liveDemoUrl?: string;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  monogram: string;
  role: string;
  period: string;
  location: string;
  workMode: string;
  highlights?: string[];
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    context?: string;
  }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export interface VerifiedRepo {
  name: string;
  url: string;
  language: string;
  summary: string;
}

export const PERSONAL_INFO = {
  name: "Anuj Mandlik",
  initials: "AM",
  title: "AI/ML Engineer & Software Developer",
  educationShort: "B.Tech in Artificial Intelligence and Data Science",
  institution: "Sanjivani University",
  graduationExpected: "2028",
  educationPeriod: "July 2024 – July 2028 (Expected)",
  location: "Kopargaon, Maharashtra, India",
  email: "anujmandlik2006@gmail.com",
  githubUrl: "https://github.com/Anuj-Mandlik1603",
  linkedinUrl: "https://www.linkedin.com/in/anuj-mandlik-95315131b/",
  researchPaperUrl: "http://www.ijrar.org/papers/IJRAR25C2985.pdf",
  heroHeadline:
    "Building Intelligent Systems. Turning Ideas Into Working Solutions.",
  heroIntro:
    "I’m Anuj Mandlik, an AI/ML Engineer and Software Developer focused on building intelligent applications, exploring machine learning, and transforming data into actionable insights.",
} as const;

export const ABOUT_CONTENT = {
  lead: "I am a B.Tech student in Artificial Intelligence and Data Science at Sanjivani University, interested in developing intelligent software systems and practical AI applications. My experience includes machine learning, LLM post-training and evaluation, data visualization, automated business intelligence, and software development.",
  pillars: [
    {
      label: "Who I Am",
      body: "An undergraduate AI & Data Science engineer based in Kopargaon, Maharashtra, focused on bridging statistical modeling, LLM workflows, and reliable software engineering.",
    },
    {
      label: "What I Build",
      body: "End-to-end analytical tools, real-time anomaly monitoring backends, AutoML evaluation pipelines, and Generative AI systems designed to turn raw data into clear decisions.",
    },
    {
      label: "Problem-Solving Approach",
      body: "Start from data integrity and clear evaluation criteria, pair interpretable visualizations with automated pipelines, and keep architecture modular so models stay inspectable.",
    },
    {
      label: "Exploring Next",
      body: "Deeper LLM alignment and evaluation benchmarks, resilient ML inference services, and applied systems that serve real operational workflows cleanly.",
    },
  ],
  focusTags: [
    "Applied Machine Learning",
    "LLM Post-Training & Eval",
    "Automated BI Systems",
    "Anomaly Detection",
    "FastAPI & Data Pipelines",
  ],
} as const;

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "autoinsight-ai",
    title: "AutoInsight AI",
    fullName: "AutoInsight AI — Automated Business Intelligence Report Generator",
    shortTagline:
      "Automated tabular analytics, KPI extraction, and Gemini-assisted executive reporting.",
    period: "January 2026 – February 2026",
    category: "AI Engineering / Business Intelligence / Data Analytics",
    filterCategory: "AI & GenAI",
    status: "Completed",
    summary:
      "An AI-powered Business Intelligence platform that analyzes CSV and Excel datasets and generates interactive dashboards, visualizations, executive summaries, and actionable business recommendations.",
    problemStatement:
      "Traditional BI workflows often require manual chart configuration, domain expertise, and separate interpretation steps—leaving non-technical decision-makers with static visualizations that show numbers without explaining underlying trends or anomalies.",
    proposedSolution:
      "AutoInsight AI automates dataset ingestion, schema detection, statistical profiling, interactive Plotly charting, and structured prompt engineering with the Google Gemini API so uploaded spreadsheets produce both visual analytics and plain-language executive recommendations.",
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Plotly",
      "Streamlit",
      "Google Gemini API",
      "Matplotlib",
      "Seaborn",
      "openpyxl",
    ],
    features: [
      "CSV and Excel (.xlsx) dataset ingestion and validation",
      "Automated KPI detection across numeric, date, and categorical columns",
      "Time-series trend analysis and correlation profiling",
      "Statistical outlier and anomaly identification",
      "Interactive dashboards and multi-chart visualizations",
      "AI-assisted executive summary and natural-language business insights",
    ],
    workflowTitle: "Conceptual Data-to-Insight Pipeline",
    workflowDisclaimer:
      "Conceptual workflow diagram representing the documented architecture in the repository. No live public demo or independent benchmark score is claimed.",
    workflowSteps: [
      {
        id: "upload",
        label: "01",
        title: "Dataset Upload",
        detail:
          "Accepts structured CSV and Excel spreadsheets via the Streamlit interface and validates file structure and column types.",
        artifacts: ["CSV / openpyxl", "Schema preview"],
      },
      {
        id: "process",
        label: "02",
        title: "Data Processing",
        detail:
          "Cleans missing values, separates numeric, datetime, and categorical features, and normalizes formats in Pandas and NumPy.",
        artifacts: ["data_processor.py", "Missing-value handling"],
      },
      {
        id: "kpi",
        label: "03",
        title: "KPI & Trend Analysis",
        detail:
          "Computes summary statistics, growth trends, correlations, and statistical anomalies across detected business metrics.",
        artifacts: ["KPI detection", "Outlier checks"],
      },
      {
        id: "viz",
        label: "04",
        title: "Visualizations",
        detail:
          "Generates interactive Plotly charts alongside Matplotlib and Seaborn analytical views for comparisons, distributions, and trends.",
        artifacts: ["visualizations.py", "Plotly / Seaborn"],
      },
      {
        id: "summary",
        label: "05",
        title: "AI-Assisted Summary",
        detail:
          "Grounds structured statistical summaries in Google Gemini API prompts to produce executive takeaways, risk alerts, and recommendations.",
        artifacts: ["ai_insights.py", "Gemini API"],
      },
    ],
    technicalModules: [
      {
        name: "AutoInsight_AI/data_processor.py",
        purpose:
          "Handles CSV/Excel parsing, data cleaning, column type inference, and statistical metric calculation.",
      },
      {
        name: "AutoInsight_AI/visualizations.py",
        purpose:
          "Builds interactive Plotly dashboards and Matplotlib/Seaborn charts for trend, distribution, and correlation views.",
      },
      {
        name: "AutoInsight_AI/ai_insights.py",
        purpose:
          "Formats computed KPIs, trends, and anomalies into structured Gemini API prompts to generate grounded natural-language summaries.",
      },
      {
        name: "AutoInsight_AI/app.py & api.py",
        purpose:
          "Coordinates the Streamlit user interface and API layer connecting ingestion, analysis, charting, and report export.",
      },
    ],
    visualKind: "bi-dashboard",
    visualCaption:
      "Conceptual BI interface schematic — illustrates AutoInsight AI’s layout and workflow (not a live capture).",
    githubUrl: "https://github.com/Anuj-Mandlik1603/AutoInsight-AI",
    githubLabel: "View AutoInsight-AI on GitHub",
  },
  {
    slug: "automl-model-comparator",
    title: "AutoML Model Comparator",
    fullName:
      "AutoML-Based Machine Learning Model Comparator & Visual Report Generator",
    shortTagline:
      "Multi-framework AutoML training, evaluation metrics, and visual analytical reporting.",
    period: "Published Project",
    category: "Machine Learning / AutoML / Research",
    filterCategory: "AutoML & Research",
    status: "Completed & Published",
    summary:
      "An AutoML-driven framework that automates model training, evaluation, and comparison across multiple machine learning algorithms, helping users analyze model performance and inspect evaluation visualizations.",
    problemStatement:
      "Selecting an appropriate machine learning algorithm across candidate model families typically involves repetitive boilerplate for preprocessing, training, metric computation, and diagnostic plotting before any fair comparison can begin.",
    proposedSolution:
      "This framework unifies multiple AutoML engines—PyCaret, H2O AutoML, and Auto-sklearn—into a structured workflow that evaluates candidate models with standard classification and regression metrics and compiles diagnostic charts into a cohesive analytical report.",
    techStack: ["PyCaret", "H2O AutoML", "Auto-sklearn", "Python"],
    features: [
      "Automated multi-algorithm model training and cross-model comparison",
      "Classification and regression evaluation (Accuracy, F1-score, RMSE)",
      "ROC-curve and confusion-matrix visual diagnostics",
      "Feature-importance inspection across trained models",
      "Structured analytical report generation for review",
    ],
    workflowTitle: "Conceptual AutoML Evaluation Workflow",
    workflowDisclaimer:
      "Conceptual representation of the documented AutoML pipeline and associated publication. Specific benchmark rankings or dataset percentages are intentionally omitted.",
    workflowSteps: [
      {
        id: "dataset",
        label: "01",
        title: "Dataset",
        detail:
          "Prepares tabular training and validation splits for consistent evaluation across AutoML engines.",
        artifacts: ["Tabular input", "Feature schema"],
      },
      {
        id: "frameworks",
        label: "02",
        title: "AutoML Frameworks",
        detail:
          "Executes candidate model search and training using PyCaret, H2O AutoML, and Auto-sklearn.",
        artifacts: ["PyCaret", "H2O AutoML", "Auto-sklearn"],
      },
      {
        id: "eval",
        label: "03",
        title: "Model Evaluation",
        detail:
          "Computes standardized metrics including Accuracy, F1-score, and RMSE across evaluated algorithms.",
        artifacts: ["Accuracy / F1", "RMSE"],
      },
      {
        id: "compare",
        label: "04",
        title: "Visual Comparison",
        detail:
          "Produces ROC curves, confusion matrices, and feature-importance charts for side-by-side inspection.",
        artifacts: ["ROC Curves", "Confusion Matrix"],
      },
      {
        id: "report",
        label: "05",
        title: "Analytical Report",
        detail:
          "Synthesizes comparative metric tables and diagnostic plots into an inspectable visual report.",
        artifacts: ["Visual Report", "Paper Reference"],
      },
    ],
    technicalModules: [
      {
        name: "Multi-Engine AutoML Layer",
        purpose:
          "Coordinates model search and training across PyCaret, H2O AutoML, and Auto-sklearn pipelines.",
      },
      {
        name: "Evaluation Metrics Engine",
        purpose:
          "Standardizes Accuracy, F1-score, and RMSE calculation across candidate algorithms.",
      },
      {
        name: "Diagnostic Visualization Suite",
        purpose:
          "Generates ROC curves, confusion matrices, and feature-importance plots to clarify model behavior.",
      },
      {
        name: "Analytical Report Output",
        purpose:
          "Packages comparative metrics and diagnostic plots into a structured format documented in the IJRAR paper.",
      },
    ],
    visualKind: "automl-matrix",
    visualCaption:
      "Conceptual AutoML comparison matrix — illustrative structure only; no fabricated model scores or benchmarks.",
    publicationUrl: "http://www.ijrar.org/papers/IJRAR25C2985.pdf",
  },
  {
    slug: "failureguardai",
    title: "FailureGuardAI",
    fullName: "FailureGuardAI — Real-Time Silent Failure Detection System",
    shortTagline:
      "FastAPI + Isolation Forest telemetry pipeline for surfacing silent operational anomalies.",
    period: "2026",
    category: "Applied Machine Learning / Backend Engineering / Monitoring",
    filterCategory: "ML & Monitoring",
    status: "Completed",
    summary:
      "An intelligent monitoring system designed to detect silent system failures and anomalous behavior in real time using machine learning.",
    problemStatement:
      "Silent failures degrade system health gradually—elevating latency, memory pressure, or disk I/O without triggering hard crash alerts until users experience service failure.",
    proposedSolution:
      "FailureGuardAI pairs a FastAPI ingestion and inference backend with an unsupervised Scikit-learn Isolation Forest model trained on normal operating baselines, persisting time-series telemetry in SQLite via SQLAlchemy and surfacing live anomaly classifications and alerts on a Chart.js dashboard.",
    techStack: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Isolation Forest",
      "SQLAlchemy",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
      "Chart.js",
    ],
    features: [
      "Real-time telemetry ingestion across five system signals (CPU, Memory, Response Time, Disk I/O, Network Latency)",
      "Unsupervised anomaly scoring with Scikit-learn Isolation Forest",
      "Three-tier health classification: Normal (< 0.3), Warning (0.3–0.6), and Abnormal (> 0.6)",
      "REST endpoints for ingestion (POST /ingest), inference (GET /predict), and filtered history (GET /history)",
      "Live Chart.js monitoring dashboard with visual alerts and event history",
    ],
    workflowTitle: "System Telemetry & Anomaly Detection Pipeline",
    workflowDisclaimer:
      "Architecture verified against the Dipex_2026/FailureGuardAI repository. No production uptime metric or benchmark latency claim is added.",
    workflowSteps: [
      {
        id: "ingest",
        label: "01",
        title: "Metrics Input",
        detail:
          "Receives CPU usage, memory usage, response time, disk I/O, and network latency JSON payloads via POST /ingest.",
        artifacts: ["POST /ingest", "data_generator/generator.py"],
      },
      {
        id: "process",
        label: "02",
        title: "Processing & Storage",
        detail:
          "Validates and scales incoming metrics using persisted scaler artifacts and logs records via SQLAlchemy into SQLite.",
        artifacts: ["backend/database.py", "scaler.pkl"],
      },
      {
        id: "detect",
        label: "03",
        title: "Anomaly Detection",
        detail:
          "Runs Isolation Forest inference via GET /predict to compute anomaly scores and classify Normal, Warning, or Abnormal states.",
        artifacts: ["ml_service.py", "Isolation Forest"],
      },
      {
        id: "alert",
        label: "04",
        title: "Alert Generation",
        detail:
          "Flags Warning (0.3–0.6) and Abnormal (> 0.6) readings visually in the frontend monitoring interface.",
        artifacts: ["frontend/app.js", "Alert feed"],
      },
      {
        id: "history",
        label: "05",
        title: "Historical Monitoring",
        detail:
          "Queries historical telemetry via GET /history with status filters to plot time-series trends in Chart.js.",
        artifacts: ["GET /history", "Chart.js"],
      },
    ],
    technicalModules: [
      {
        name: "FailureGuardAI/backend/main.py & ml_service.py",
        purpose:
          "FastAPI server exposing /ingest, /predict, and /history endpoints with Isolation Forest inference.",
      },
      {
        name: "FailureGuardAI/backend/database.py",
        purpose:
          "SQLAlchemy models and SQLite persistence layer for time-series metric storage and filtered queries.",
      },
      {
        name: "FailureGuardAI/ml_model/train_model.py",
        purpose:
          "Trains the Isolation Forest model and fits the feature scaler on normal operational metric baselines.",
      },
      {
        name: "FailureGuardAI/frontend/ & data_generator/",
        purpose:
          "HTML/CSS/JS + Chart.js live dashboard and Python telemetry simulator for testing anomaly states.",
      },
    ],
    visualKind: "telemetry-monitor",
    visualCaption:
      "Conceptual telemetry monitor schematic grounded in the verified Dipex_2026/FailureGuardAI API schema.",
    githubUrl: "https://github.com/Anuj-Mandlik1603/Dipex_2026",
    githubLabel: "View Dipex_2026 (FailureGuardAI) on GitHub",
  },
];

export const VERIFIED_GITHUB_REPOS: VerifiedRepo[] = [
  {
    name: "AutoInsight-AI",
    url: "https://github.com/Anuj-Mandlik1603/AutoInsight-AI",
    language: "Python",
    summary:
      "Automated BI platform combining Pandas/Plotly analytics with Google Gemini API insights.",
  },
  {
    name: "Dipex_2026",
    url: "https://github.com/Anuj-Mandlik1603/Dipex_2026",
    language: "Python",
    summary:
      "Houses FailureGuardAI: FastAPI, SQLite, Chart.js, and Isolation Forest anomaly detection.",
  },
  {
    name: "TourismFlow-AI",
    url: "https://github.com/Anuj-Mandlik1603/TourismFlow-AI",
    language: "Python",
    summary:
      "FastAPI + Next.js tourism management platform featuring XGBoost crowd prediction and itinerary generation.",
  },
  {
    name: "Flight-Delay-Time-Prediction",
    url: "https://github.com/Anuj-Mandlik1603/Flight-Delay-Time-Prediction",
    language: "Python / Streamlit",
    summary:
      "Machine learning pipeline with feature engineering, weather/flight API modules, and Streamlit interface.",
  },
  {
    name: "Book-Recommendation-System",
    url: "https://github.com/Anuj-Mandlik1603/Book-Recommendation-System",
    language: "Python",
    summary: "Book recommendation system built in Python.",
  },
  {
    name: "Face-Detection-System",
    url: "https://github.com/Anuj-Mandlik1603/Face-Detection-System",
    language: "Python / OpenCV",
    summary:
      "Face detection and recognition scripts supporting virtual attendance marking.",
  },
];

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "vaidsys",
    organization: "Vaidsys Technologies",
    monogram: "VT",
    role: "Data Science Intern",
    period: "August 2026 – September 2026",
    location: "Pune District, Maharashtra, India",
    workMode: "Remote",
  },
  {
    id: "ethara",
    organization: "Ethara AI",
    monogram: "EA",
    role: "LLM Post-Training Intern",
    period: "February 2026 – May 2026",
    location: "Gurugram, Haryana, India",
    workMode: "Remote",
    highlights: [
      "Contributed to post-training pipelines for large language models, focusing on instruction tuning and model alignment workflows.",
      "Designed and ran evaluation benchmarks to measure model quality across prompt categories, surfacing failure modes and guiding iteration cycles.",
    ],
  },
  {
    id: "suvidha",
    organization: "Suvidha Foundation",
    monogram: "SF",
    role: "Machine Learning Intern",
    period: "February 2026 – April 2026",
    location: "Nagpur, Maharashtra, India",
    workMode: "Remote",
    highlights: [
      "Built and deployed machine-learning models to support social-sector use cases for an NGO serving underprivileged communities across Maharashtra.",
      "Contributed to data-visualization dashboards that communicated ML outputs to non-technical stakeholders, supporting faster decision-making.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core implementation languages",
    items: [
      { name: "Python", context: "AutoInsight AI, FailureGuardAI, ML Internships" },
      { name: "C++", context: "Data Structures & Algorithms" },
    ],
  },
  {
    id: "ml-ai",
    title: "Machine Learning & AI",
    subtitle: "Modeling, alignment, and evaluation",
    items: [
      { name: "Machine Learning", context: "FailureGuardAI, Suvidha Foundation" },
      { name: "AutoML", context: "AutoML Model Comparator" },
      { name: "LLM Post-Training", context: "Ethara AI" },
      { name: "Instruction Tuning", context: "Ethara AI" },
      { name: "Model Evaluation", context: "Ethara AI, AutoML Comparator" },
      { name: "Generative AI", context: "AutoInsight AI" },
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    subtitle: "Processing, KPIs, and diagnostics",
    items: [
      { name: "Pandas", context: "AutoInsight AI" },
      { name: "NumPy", context: "AutoInsight AI" },
      { name: "Data Analysis", context: "AutoInsight AI, Internships" },
      { name: "KPI Detection", context: "AutoInsight AI" },
      { name: "Trend Analysis", context: "AutoInsight AI" },
      { name: "Anomaly Detection", context: "FailureGuardAI, AutoInsight AI" },
    ],
  },
  {
    id: "visualization",
    title: "Data Visualization",
    subtitle: "Interactive dashboards & reporting",
    items: [
      { name: "Plotly", context: "AutoInsight AI" },
      { name: "Matplotlib", context: "AutoInsight AI" },
      { name: "Seaborn", context: "AutoInsight AI" },
      { name: "Streamlit", context: "AutoInsight AI" },
      { name: "Chart.js", context: "FailureGuardAI" },
    ],
  },
  {
    id: "backend-db",
    title: "Backend & Databases",
    subtitle: "APIs, ORMs, and persistence",
    items: [
      { name: "FastAPI", context: "FailureGuardAI" },
      { name: "SQLAlchemy", context: "FailureGuardAI" },
      { name: "SQLite", context: "FailureGuardAI" },
      { name: "PostgreSQL", context: "Relational persistence" },
      { name: "MongoDB Atlas", context: "Document store & transactions" },
    ],
  },
  {
    id: "other-tech",
    title: "Frameworks & Web Tooling",
    subtitle: "ML libraries, APIs, and interfaces",
    items: [
      { name: "Scikit-learn", context: "FailureGuardAI (Isolation Forest)" },
      { name: "PyCaret", context: "AutoML Comparator" },
      { name: "H2O AutoML", context: "AutoML Comparator" },
      { name: "Auto-sklearn", context: "AutoML Comparator" },
      { name: "Google Gemini API", context: "AutoInsight AI" },
      { name: "openpyxl", context: "AutoInsight AI" },
      { name: "HTML / CSS / JavaScript", context: "FailureGuardAI UI" },
      { name: "Git and GitHub", context: "Version control & collaboration" },
    ],
  },
];

export const RESEARCH_PUBLICATION = {
  title:
    "AutoML-Based Machine Learning Model Comparator and Visual Report Generator",
  pdfUrl: "http://www.ijrar.org/papers/IJRAR25C2985.pdf",
  status: "Published Project Paper (IJRAR)",
  paperCode: "IJRAR25C2985",
  summary:
    "Presents an automated machine learning comparison and visual reporting approach that streamlines multi-algorithm training, standard evaluation metrics (Accuracy, F1-score, RMSE), and diagnostic visualizations (ROC curves, confusion matrices, and feature importance) across frameworks including PyCaret, H2O AutoML, and Auto-sklearn.",
  associatedProjectSlug: "automl-model-comparator" as const,
  verificationNote:
    "The official PDF URL supplied by the author is linked directly. Automated server-side PDF download was blocked by a host TLS certificate chain check during verification, so only details directly confirmed from the supplied brief are shown here without inventing additional bibliographic fields.",
};

export const ACHIEVEMENTS = [
  {
    title: "Industrial Hackathon 2025",
    award: "First Prize Winner",
    year: "2025",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Project Management Foundations",
    issuer: "LinkedIn",
    category: "Engineering Delivery",
  },
  {
    title: "Generative AI",
    issuer: "Microsoft and LinkedIn",
    category: "Artificial Intelligence",
  },
  {
    title: "Data Structures & Algorithms Course for Beginners",
    issuer: "ScholarHat",
    category: "Computer Science",
  },
  {
    title: "Business Intelligence",
    issuer: "IBM",
    category: "Data & Analytics",
  },
  {
    title: "Getting Started with MongoDB Atlas",
    issuer: "MongoDB",
    category: "Databases",
  },
  {
    title: "MongoDB Transactions",
    issuer: "MongoDB",
    category: "Databases",
  },
];
