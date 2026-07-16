/**
 * profile.js — single source of truth for the whole portfolio.
 *
 * This is the GENERALIZED identity, synthesized from the three tailored
 * résumés (AI, Data Engineering, Google/SWE) into one role-agnostic story.
 * Edit anything here and it flows through every section + the hero.
 */

export const profile = {
  // --- Identity ------------------------------------------------------------
  firstName: "Akshayaa",
  lastName: "Prabakar",
  location: "New York, United States",
  tagline: "Data, AI & Software Engineer · Portfolio 2026",

  // Short line for the hero (kept tight + cinematic)
  heroRole:
    "Data engineer building large-scale pipelines, warehousing, and cloud infrastructure — and a software & AI engineer bringing LLMs, RAG, and agentic systems to production on top of them. Master’s in Computer Science at NYU.",

  // Longer generalized summary for the About section
  summary:
    "I build the data foundations that production systems run on — large-scale ETL and streaming pipelines, warehousing, and cloud infrastructure — and layer applied AI on top, from LLMs and RAG to multi-agent workflows. I work across the full lifecycle: data preparation and retrieval, model integration, and rigorous evaluation, turning ideas into reliable, real-world software.",

  // --- Contact -------------------------------------------------------------
  email: "ap9013@nyu.edu",
  phone: "+1 929 930 7244",
  linkedin: "https://www.linkedin.com/in/akshayaa-prabakar-7b1979282/",
  linkedinLabel: "linkedin.com/in/akshayaa-prabakar",

  // --- Headline stats ------------------------------------------------------
  stats: [
    { value: "3+", label: "Years building data & AI systems" },
    { value: "~300", label: "Grad students mentored as Head TA" },
    { value: "~40K", label: "Documents processed for LLM training" },
    { value: "🏆", label: "MIT Bitcoin Hackathon — Community Prize" },
  ],

  // --- What I do (generalized capability pillars) --------------------------
  pillars: [
    {
      title: "Data Engineering",
      body: "Large-scale ETL and streaming pipelines on Spark, Kafka, and the cloud — Teradata & Snowflake warehousing with query tuning and orchestration at production scale.",
    },
    {
      title: "Applied GenAI & LLMs",
      body: "RAG over vector databases, LLM fine-tuning and Domain-Adaptive Pre-Training, prompt engineering, and multi-modal (text + image) generation.",
    },
    {
      title: "Agentic Systems",
      body: "Multi-agent orchestration with LangChain, LangGraph, and LangSmith — tool-using agents (Claude, Hugging Face, Gemini) for multi-step automation.",
    },
    {
      title: "Trustworthy ML & Governance",
      body: "Model evaluation, explainability, fairness/drift monitoring, and AI governance aligned to NIST risk frameworks and ISO 42001.",
    },
  ],

  // --- Skills (the union across all three résumés) -------------------------
  skills: [
    {
      group: "Data Engineering",
      items: [
        "SQL / PL-SQL",
        "Apache Spark",
        "PySpark",
        "Hadoop",
        "Kafka",
        "Dask",
        "Ab Initio",
        "Informatica PowerCenter",
        "Control-M",
        "Teradata",
        "Snowflake",
      ],
    },
    {
      group: "Cloud & DevOps",
      items: [
        "AWS (S3, EC2, Lambda)",
        "Azure",
        "GCP",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "CI/CD",
        "Git / GitHub",
      ],
    },
    {
      group: "AI & GenAI",
      items: [
        "Large Language Models",
        "RAG",
        "LLM Fine-Tuning",
        "Domain-Adaptive Pre-Training",
        "Prompt Engineering",
        "Multi-Modal Generation",
        "Embeddings",
        "Vector Databases",
      ],
    },
    {
      group: "Agentic Systems",
      items: [
        "LangChain",
        "LangGraph",
        "LangSmith",
        "Multi-Agent Orchestration",
        "Tool-Using Agents",
        "Claude",
        "Hugging Face",
        "Gemini",
      ],
    },
    {
      group: "Machine Learning",
      items: [
        "TensorFlow",
        "PyTorch",
        "Model Evaluation",
        "Explainability",
        "Fairness / Drift Monitoring",
        "Synthetic Data Generation",
      ],
    },
    {
      group: "Languages & Governance",
      items: [
        "Python",
        "SQL",
        "Bash / Unix",
        "NIST AI Risk",
        "ISO 42001",
        "PII Protection",
        "SC-900",
      ],
    },
  ],

  // --- Experience ----------------------------------------------------------
  experience: [
    {
      company: "CEARTscore",
      role: "Software Engineering Intern",
      location: "New York, NY",
      period: "Jan 2026 – May 2026",
      points: [
        "Built a RAG system over vector databases with embedding workflows, and multi-agent LLM workflows that automated multi-step document analysis and content generation, cutting manual analysis effort significantly.",
        "Designed and automated a multi-source data pipeline on Azure processing ~1,000 documents, with PII reduction, validation, secure storage, and preprocessing for model training.",
        "Prepared and processed a corpus of ~40K documents for domain-specific LLM fine-tuning and Domain-Adaptive Pre-Training.",
      ],
      tags: ["RAG", "LLM Agents", "Azure", "Fine-Tuning"],
    },
    {
      company: "Block Convey",
      role: "Software Engineering Intern",
      location: "New York, NY",
      period: "Jun 2025 – Aug 2025",
      points: [
        "Built an end-to-end synthetic data generator with multi-stage PII masking; a core contribution to the company’s patent portfolio.",
        "Re-engineered a monolithic pipeline into a parallel, agent-based system on GCP, roughly doubling processing throughput (~50% faster) via distributed workflow handling, validation, and monitoring.",
        "Developed a NIST-aligned data validation and quality framework that reduced manual review and reporting time by ~80% through automated pre-validation.",
      ],
      tags: ["Synthetic Data", "Multi-Agent", "GCP", "AI Governance"],
    },
    {
      company: "New York University",
      role: "Graduate Teaching Assistant — Big Data (CS-GY-6513)",
      location: "New York, NY",
      period: "Sep 2024 – May 2026",
      points: [
        "Head TA for three semesters; mentored nearly 300 graduate students in Hadoop, Spark, Dask, Kafka, and NoSQL, and guided dozens of project teams from proposal to final demonstration.",
      ],
      tags: ["Spark", "Kafka", "Hadoop", "Mentorship"],
    },
    {
      company: "Accenture Solutions Pvt. Ltd.",
      role: "Data Engineering Associate",
      location: "Chennai, India",
      period: "Oct 2022 – Jul 2024",
      points: [
        "Optimized data transformation processes using Ab Initio and Informatica PowerCenter, improving data accuracy and ETL performance by ~40% through advanced Teradata query tuning, and streamlined dozens of Control-M jobs to enhance ETL workflows and reduce processing errors, ensuring reliable validation, migration, and testing.",
        "Designed and refined stored procedures, views, and tables in Teradata and Snowflake, improving query performance to support data-driven decision-making.",
      ],
      tags: ["ETL", "Teradata", "Snowflake", "Control-M"],
    },
    {
      company: "IIT Madras",
      role: "Project Associate",
      location: "Chennai, India",
      period: "Nov 2021 – Oct 2022",
      points: [
        "Built and optimized ML/DL models on large datasets, handling data preparation, feature engineering, and pipeline workflows to support research.",
      ],
      tags: ["ML/DL", "Feature Engineering", "Research"],
    },
  ],

  // --- Projects ------------------------------------------------------------
  projects: [
    {
      name: "Enterprise ETL & Warehouse Optimization",
      blurb:
        "Large-scale ETL pipelines feeding Teradata and Snowflake warehouses — built with Ab Initio, Informatica PowerCenter, and Control-M orchestration, with query tuning and stored-procedure design to keep production data processing fast and reliable.",
      stack: [
        "Teradata",
        "Snowflake",
        "Ab Initio",
        "Informatica",
        "Control-M",
      ],
      meta: "Data Engineering · Production",
    },
    {
      name: "AR Interactive Life Library",
      blurb:
        "A modular, memory-aware, multi-modal agentic pipeline where specialized agents handle context extraction, location/data retrieval, narrative prompt generation, and visual refinement — with usage-based billing for AI generation calls.",
      stack: [
        "LangChain",
        "LangGraph",
        "LangSmith",
        "Hugging Face",
        "Gemini Image Models",
      ],
      meta: "Multi-Agent · Multi-Modal",
    },
    {
      name: "Eclipse",
      blurb:
        "A policy-controlled treasury for autonomous AI agents — deterministic spending rules and on-chain settlement backed by verifiable audit trails.",
      stack: ["Autonomous Agents", "On-Chain Settlement", "Audit Trails"],
      meta: "MIT Bitcoin Hackathon — Community Prize 🏆",
    },
  ],

  // --- Education -----------------------------------------------------------
  education: [
    {
      degree: "M.S. in Computer Science",
      school: "New York University",
      location: "United States",
      period: "Aug 2024 – May 2026",
      score: "GPA 3.5 / 4",
    },
    {
      degree: "B.E. in Computer Science & Engineering",
      school: "Anna University",
      location: "Chennai, India",
      period: "Aug 2018 – May 2022",
      score: "8.2 / 10",
    },
  ],

  certifications: ["SC-900 — Security, Compliance & Identity"],
};

export default profile;
