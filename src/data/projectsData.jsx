import { FaCode, FaDatabase, FaRobot, FaChartLine } from "react-icons/fa";
import { SiPytorch, SiJavascript, SiFastapi } from "react-icons/si";

export const projectsData = [
  {
    id: 1,
    slug: "speaker-diarization",
    title: "Overlap-Aware Speaker Diarization",
    shortDescription:
      "Built and fine-tuned an overlap-aware speaker diarization pipeline with multi-speaker segmentation, speaker embeddings, RTTM processing, clustering, and frame-level activity prediction for conversational audio analysis.",
    longDescription:
      "This project involved building a sophisticated machine learning pipeline for speaker diarization—the task of determining 'who spoke when' in audio recordings. The system handles overlapping speech, multiple speakers, and complex acoustic environments. I implemented speaker embedding extraction, clustering algorithms, and temporal boundary detection.",
    stack: "PyTorch, pyannote.audio, SpeechBrain",
    tech: [
      { name: "PyTorch", color: "#EE4C2C" },
      { name: "Python", color: "#3776AB" },
      { name: "SpeechBrain", color: "#4D7EA8" },
      { name: "Audio Processing", color: "#FF6B9D" },
    ],
    features: [
      "Multi-speaker segmentation with overlap detection",
      "Speaker embedding extraction and clustering",
      "RTTM format processing and validation",
      "Frame-level activity prediction",
      "Real-time diarization pipeline",
    ],
    accent: "violet",
    accentGradient: "from-violet-600 to-purple-600",
    accentGlow: "rgba(168, 85, 247, 0.3)",
    icon: <SiPytorch />,
    year: 2024,
    status: "Completed",
    github: "https://github.com/",
    demo: "https://demo.example.com",
    challenges:
      "Handling overlapping speech segments and maintaining accuracy across different acoustic environments required careful tuning of clustering parameters and speaker embedding models.",
    learning:
      "Deep understanding of speech signal processing, clustering algorithms, and production ML pipelines.",
  },
  {
    id: 2,
    slug: "state-machine",
    title: "STATE//MACHINE",
    shortDescription:
      "Developed an interactive Turing Machine simulator featuring animated tape execution, live state diagrams, step-by-step transition tracking, and multiple formal language recognizers.",
    longDescription:
      "STATE//MACHINE is an interactive web-based Turing Machine simulator that visualizes the concepts of formal computation theory. Users can design custom machines, watch them execute with animated tape movements, and see real-time state transitions. The project includes pre-built machines for various formal languages.",
    stack: "HTML5, CSS3, Vanilla JavaScript, Canvas API",
    tech: [
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "Canvas API", color: "#4D7EA8" },
      { name: "HTML5", color: "#E34C26" },
      { name: "CSS3", color: "#1572B6" },
    ],
    features: [
      "Interactive Turing Machine design interface",
      "Animated tape execution visualization",
      "Real-time state diagram rendering",
      "Step-by-step transition tracking",
      "Multiple pre-built formal language recognizers",
      "Breakpoint and debug mode",
    ],
    accent: "gold",
    accentGradient: "from-yellow-500 to-amber-600",
    accentGlow: "rgba(251, 191, 36, 0.3)",
    icon: <SiJavascript />,
    year: 2023,
    status: "Completed",
    github: "https://github.com/",
    demo: "https://demo.example.com",
    challenges:
      "Implementing smooth animations for tape movements and state transitions while maintaining performance with complex machine definitions.",
    learning:
      "Mastery of Canvas API, computational theory visualization, and interactive UI design.",
  },
  {
    id: 3,
    slug: "ai-readme-generator",
    title: "AI README Generator Agent",
    shortDescription:
      "Created an LLM-powered documentation generator that analyzes complete project codebases and automatically produces structured production-ready README files using LangChain orchestration.",
    longDescription:
      "This tool leverages large language models to analyze entire codebases and generate comprehensive, production-ready README documentation. It uses LangChain for orchestration, automatically extracting key information and structuring it into clear sections including setup instructions, API documentation, and usage examples.",
    stack: "FastAPI, LangChain, Gemini API",
    tech: [
      { name: "FastAPI", color: "#009688" },
      { name: "LangChain", color: "#4D7EA8" },
      { name: "Gemini API", color: "#4285F4" },
      { name: "Python", color: "#3776AB" },
    ],
    features: [
      "Automatic codebase analysis and comprehension",
      "Multi-section README generation",
      "API documentation extraction",
      "Setup and installation guide generation",
      "Usage examples with code snippets",
      "Markdown formatting with proper structure",
    ],
    accent: "green",
    accentGradient: "from-green-500 to-emerald-600",
    accentGlow: "rgba(34, 197, 94, 0.3)",
    icon: <SiFastapi />,
    year: 2024,
    status: "Completed",
    github: "https://github.com/",
    demo: "https://demo.example.com",
    challenges:
      "Ensuring LLM outputs are consistent, well-formatted, and accurately reflect the codebase structure without hallucinations.",
    learning:
      "Advanced LLM orchestration patterns, prompt engineering, and document generation pipelines.",
  },
  {
    id: 4,
    slug: "strata-market-engine",
    title: "STRATA Market Intelligence Engine",
    shortDescription:
      "Engineered a multi-agent financial intelligence platform combining deterministic technical analysis pipelines with LLM reasoning for contextual market analysis and tactical trading playbooks.",
    longDescription:
      "STRATA is a sophisticated market intelligence system that combines traditional technical analysis with AI reasoning. It fetches real-time market data, runs deterministic technical indicators, and uses LLMs to provide contextual analysis and trading recommendations. The system generates personalized trading playbooks based on market conditions.",
    stack: "Streamlit, Gemini API, pandas-ta, yfinance",
    tech: [
      { name: "Streamlit", color: "#FF2B2B" },
      { name: "Gemini API", color: "#4285F4" },
      { name: "yfinance", color: "#4D7EA8" },
      { name: "pandas-ta", color: "#150458" },
    ],
    features: [
      "Real-time market data fetching",
      "Deterministic technical analysis indicators",
      "LLM-powered market interpretation",
      "Tactical trading playbook generation",
      "Multi-timeframe analysis",
      "Risk assessment and position sizing",
    ],
    accent: "red",
    accentGradient: "from-red-500 to-rose-600",
    accentGlow: "rgba(239, 68, 68, 0.3)",
    icon: <FaChartLine />,
    year: 2024,
    status: "Completed",
    github: "https://github.com/",
    demo: "https://demo.example.com",
    challenges:
      "Balancing deterministic technical analysis with LLM reasoning to avoid overconfident predictions while maintaining actionable insights.",
    learning:
      "Financial data processing, technical analysis algorithms, multi-agent systems, and risk management principles.",
  },
];
