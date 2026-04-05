import { Project, Paper } from "./types";

export const featuredProjects: Project[] = [
  {
    id: "financial-lab",
    title: "Tactiq",
    tagline: "Autonomous capital allocation engine for Indian equities",
    description:
      "A stateful financial decision engine that backtests five regime-aware trading strategies across 150 Indian equities (NSE). Features intelligent universe selection, ATR-based position sizing, and a planned LLM-based meta-selector to dynamically weight strategies by market regime.",
    tech: ["Python", "SQLite", "Claude API", "NumPy"],
    githubUrl: "https://github.com/Ukd1796/Financial_lab",
    liveUrl: "https://www.tactiq.in",
    featured: true,
    wip: true,
  },
  {
    id: "donutdata",
    title: "DonutData",
    tagline: "Data platform for modern analytics",
    description:
      "A full-stack data platform built under the DonutData Organization. DonutData makes complex data workflows accessible — from ingestion to visualization — with a clean, modern interface. 101 commits deep and actively developed.",
    tech: ["TypeScript", "React", "Node.js"],
    githubUrl: "https://github.com/DonutDataOrganization/donutData_Frontend",
    featured: true,
    org: "DonutDataOrganization",
    videoUrl: "https://www.youtube.com/shorts/fLPiTANItCM",
  },
];

export const otherProjects: Project[] = [
  {
    id: "spacevest",
    title: "SpaceVest",
    tagline: "Sustainable investment platform",
    description:
      "A web and mobile platform connecting investors with sustainable, ESG-aligned opportunities. Features portfolio management, advisory services, and real-time chat — built for the future of conscious capital allocation.",
    tech: ["Flutter", "Dart", "JavaScript", "Node.js"],
    githubUrl: "https://github.com/Ukd1796/SpaceVest",
    featured: false,
  },
  {
    id: "savant-1",
    title: "Savant-1",
    tagline: "AI-powered collaborative research workspace",
    description:
      "A research assistant platform where teams can join shared workspaces, annotate PDFs, and get AI-generated summaries. Built to solve the friction of fragmented research workflows.",
    tech: ["JavaScript", "Node.js", "CSS", "ML"],
    githubUrl: "https://github.com/Ukd1796/Savant-1",
    featured: false,
  },
  {
    id: "safesocial",
    title: "SafeSocial",
    tagline: "ML-powered hateful content filter for social media",
    description:
      "A Chrome extension using TensorFlow and FastAPI to detect and block hateful comments on YouTube and Twitter in real-time. Built in 24 hours at a hackathon.",
    tech: ["Python", "TensorFlow", "FastAPI", "Chrome Extension"],
    githubUrl: "https://github.com/Ukd1796/SafeSocial",
    featured: false,
  },
];

export const papers: Paper[] = [
  {
    id: "dmm-icml-2025",
    title:
      "DMM: Distributed Matrix Mechanism for Differentially-Private Federated Learning using Packed Secret Sharing",
    authors: "Alexander Bienstock, Ujjwal Kumar, Antigoni Polychroniadou",
    venue: "ICML 2025",
    year: 2025,
    abstract:
      "Federated Learning solutions with central Differential Privacy have seen large improvements in utility from the matrix mechanism, while distributed (more private) DP approaches have lagged behind. We introduce the distributed matrix mechanism to achieve the best-of-both-worlds: better privacy of distributed DP and better utility from the matrix mechanism. We accomplish this using a novel cryptographic protocol that securely transfers sensitive values across client committees of different training iterations with constant communication overhead, accommodating the dynamic participation and dropout of users required by FL.",
    url: "https://openreview.net/forum?id=GdzTE7eruH",
  },
  {
    id: "inference-attacks-2024",
    title: "A Comprehensive Analysis of Inference Attacks in Federated Learning",
    authors: "Ujjwal Kumar et al.",
    venue: "IEEE",
    year: 2024,
    abstract:
      "This paper presents a comprehensive analysis of inference attacks targeting federated learning systems, examining how the decentralised nature of FL introduces unique privacy vulnerabilities. We systematically evaluate membership inference, attribute inference, and model inversion attacks across diverse FL settings, analysing their effectiveness and the conditions under which they succeed. The study provides insights into designing more robust privacy-preserving federated systems.",
    url: "https://ieeexplore.ieee.org/abstract/document/10450123",
  },
  {
    id: "metafrs-2023",
    title:
      "MetaFRS: Federated Learning based Cold Start Recommendation System using Meta-Learning",
    authors: "Ujjwal Kumar, Dhairya Ameria, Pragya Gupta",
    venue: "IEEE EASCT 2023",
    year: 2023,
    abstract:
      "Recommendation systems face two core challenges: user privacy and the cold start problem where insufficient data prevents accurate recommendations for new users or items. We address both by combining Graph Federated Learning — enabling distributed model training without raw data sharing — with meta-learning techniques that allow the system to rapidly adapt to new users with minimal data, delivering personalised recommendations while preserving privacy.",
    url: "https://ieeexplore.ieee.org/abstract/document/10392700",
  },
  {
    id: "keyword-prediction-2023",
    title:
      "Preserving Privacy in Next Keyword Prediction using Federated Learning",
    authors: "Shruti Tyagi, Aditya Pawar, Ujjwal Kumar, Dhairya Ameria",
    venue: "IEEE",
    year: 2023,
    abstract:
      "Next keyword prediction is widely used in mobile keyboards and search systems, but centralised training on user typing data raises significant privacy concerns. We propose a federated learning framework that trains keyword prediction models directly on-device, ensuring raw keystroke data never leaves the user's device. Our approach achieves competitive prediction accuracy while providing formal privacy guarantees, demonstrating that utility and privacy need not be at odds in NLP applications.",
    url: "https://ieeexplore.ieee.org/abstract/document/10435224",
  },
];
