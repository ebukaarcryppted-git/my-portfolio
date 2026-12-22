export interface SoftwareSkill {
  name: string;
  level: number;
  category: string;
}

export interface SpecialtyItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface WorkflowStage {
  step: string;
  category: string;
  tools: string;
  subtitle: string;
  description: string;
}

export interface Web2ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
  current?: boolean;
}

export interface Web3ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  locationType: string;
  period: string;
  duration: string;
  logo: string;
  active: boolean;
  sector: "Networks & Alpha" | "BTC & Collectibles" | "Community";
  handle?: string;
  website?: string;
  badgeMetric?: string;
  summary?: string;
  highlights?: string[];
}

export interface SocialLinkItem {
  id: "x" | "telegram" | "discord" | "linkedin" | "instagram" | "contra";
  label: string;
  handle: string;
  href?: string;
  copyValue?: string;
  priority: "web2" | "ai" | "evaluator" | "web3" | "both";
}

export interface AiVideoProjectItem {
  id: string;
  title: string;
  category: "Narrative & Action" | "Commercial & Brand" | "Character & Agent FX";
  summary: string;
  tools: string[];
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  highlight?: string;
}

export interface AiWorkflowStage {
  phase: string;
  tools: string;
  subtitle: string;
  description: string;
}

export interface AiEvalExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  badge?: string;
  current?: boolean;
  href?: string;
  hrefLabel?: string;
  summary: string;
  highlights: string[];
}

export const profileData = {
  displayName: "ebukaar",
  fullName: "Ebuka Chinemerem",
  email: "ebukakaus567@gmail.com",
  location: "Remote, UTC +1",
  regionLabel: "Remote / Worldwide",
  availability: "Open to full-time roles and freelance projects",
  resumeUrl: "/Ebuka-Chinemerem-Resume.pdf",
  aiEvaluatorResumeUrl: "/Ebuka-Chinemerem-AI-Evaluator-CV.pdf",
  web2Title: "Full-Stack Video Editor",
  aiEvaluatorTitle: "AI Training & Evaluator · AI Agent & Product Tester",
  web3Title: "Business Development, Collaboration and Partnership Manager",
};

export const socialLinks: SocialLinkItem[] = [
  {
    id: "x",
    label: "X",
    handle: "@ebukaarcryppted",
    href: "https://x.com/ebukaarcryppted",
    priority: "both",
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@ebukaarcryppted",
    href: "https://t.me/ebukaarcryppted",
    priority: "web3",
  },
  {
    id: "discord",
    label: "Discord",
    handle: "ebukaarcryppted",
    copyValue: "ebukaarcryppted",
    priority: "web3",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/dothraki",
    href: "https://www.linkedin.com/in/dothraki/",
    priority: "both",
  },
  {
    id: "contra",
    label: "Contra",
    handle: "ebukaarcryppted",
    href: "https://contra.com/ebukaarcryppted/work",
    priority: "both",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@blu3aquafina",
    href: "https://www.instagram.com/blu3aquafina/",
    priority: "ai",
  },
];

export const web2Data = {
  roleTitle: "Full-Stack Video Editor",
  heroSubtitle:
    "Commercials, YouTube, high-engagement reels, product reveals, and food showcases.",
  shortBio:
    "Professional Video Editor with 5 years of experience delivering compelling visual stories for global brands and creators. Specialized in commercials, educational videos, YouTube content, high-engagement reels, product reveals, and food showcases. Expert in pacing, dynamic sound design, color grading, and modern post-production workflows tailored to client goals.",
  technicalSkillsSummary:
    "Expert in pacing, dynamic sound design, color grading, and modern post-production workflows tailored to client goals.",
  freelanceServicesSummary:
    "Specialized in commercials, educational videos, YouTube content, high-engagement reels, product reveals, and food showcases.",
  achievements: [
    {
      value: "43+",
      label: "Projects completed",
      detail: "Across commercials, YouTube, reels, and reveals",
    },
    {
      value: "60+",
      label: "Brands supported",
      detail: "Global brands, creators, and digital studios",
    },
    {
      value: "8.5M+",
      label: "Audience reach",
      detail: "Retention-focused visual storytelling",
    },
    {
      value: "5 yrs",
      label: "Editing experience",
      detail: "End-to-end modern post-production",
    },
  ],
  specialties: [
    {
      id: "commercials",
      title: "Commercial & Ads",
      summary:
        "High-converting brand commercials structured with clear narrative pacing and clean visual hierarchy.",
      deliverables: ["Brand Spots", "Paid Social Ads", "Promo Campaigns"],
    },
    {
      id: "youtube",
      title: "YouTube Videos",
      summary:
        "Long-form creator and brand edits engineered for sustained retention, pacing, and watch time.",
      deliverables: ["Flagship Videos", "Documentaries", "Retention Edits"],
    },
    {
      id: "reels",
      title: "Reels & Short-Form",
      summary:
        "Fast-paced vertical edits combining scroll-stopping hooks, crisp transitions, and dynamic sound design.",
      deliverables: ["Instagram Reels", "YouTube Shorts", "TikTok"],
    },
    {
      id: "product-reveals",
      title: "Product Reveals",
      summary:
        "Launch films and product showcases timed to custom audio accents, motion callouts, and precise cuts.",
      deliverables: ["Launch Trailers", "Feature Showcases", "Teasers"],
    },
    {
      id: "food-showcase",
      title: "Food Showcase",
      summary:
        "Color-graded culinary edits highlighting texture, smooth speed ramps, and tactile sound effects.",
      deliverables: ["Culinary Reels", "Brand Films", "Menu Showcases"],
    },
    {
      id: "educational",
      title: "Educational",
      summary:
        "Structured tutorials, explainers, and course modules built for visual clarity and viewer focus.",
      deliverables: ["Course Series", "Explainers", "Walkthroughs"],
    },
  ] as SpecialtyItem[],
  software: [
    { name: "Shotdeck", level: 95, category: "Visual Research" },
    { name: "Sound & Color", level: 95, category: "Post Craft" },
    { name: "CapCut", level: 92, category: "Editing" },
    { name: "ElevenLabs", level: 92, category: "Audio AI" },
    { name: "Premiere Pro", level: 90, category: "Editing" },
    { name: "Frameset", level: 90, category: "Visual Research" },
    { name: "Frame.io", level: 88, category: "Review" },
    { name: "ClickUp", level: 85, category: "Workflow" },
  ] as SoftwareSkill[],
  workflow: [
    {
      step: "01",
      category: "Core Suite",
      tools: "CapCut & Premiere Pro",
      subtitle: "Advanced Video Editing",
      description:
        "Precision timeline assembly, rhythm-first pacing, transitions, motion graphics, and color grading.",
    },
    {
      step: "02",
      category: "Collaboration",
      tools: "Frame.io & ClickUp",
      subtitle: "Project Review Pipeline",
      description:
        "Timecode-accurate feedback loops, structured asset delivery, and predictable turnaround schedules.",
    },
    {
      step: "03",
      category: "Creative AI & Visuals",
      tools: "Shotdeck, Frameset & ElevenLabs",
      subtitle: "Visual Research & Audio AI",
      description:
        "Reference-driven visual direction, shot curation, custom AI voiceovers, and layered soundscapes.",
    },
  ] as WorkflowStage[],
  experience: [
    {
      period: "2026 – Present",
      role: "Video Editor",
      company: "CapCut (via Contra)",
      current: true,
      summary:
        "Editing high-performance promotional videos and short-form content for CapCut.",
      highlights: [
        "Delivering polished video edits following strict creative briefs.",
        "Optimizing pacing, sound effects, and transitions for viral retention.",
        "Collaborating through Frame.io and ClickUp for rapid delivery cycles.",
        "Maintaining brand consistency across diverse promotional assets.",
      ],
    },
    {
      period: "2023 – 2025",
      role: "Lead Video Editor",
      company: "Commercial & Digital Content",
      summary:
        "Managed post-production for commercial campaigns, YouTube creators, and product launches.",
      highlights: [
        "Edited commercial advertisements and product reveal videos.",
        "Designed motion graphics and custom voiceovers with ElevenLabs.",
        "Supervised asset review and client feedback workflows on Frame.io.",
        "Created color-graded food showcase and educational video series.",
      ],
    },
    {
      period: "2021 – 2023",
      role: "Video Editor & Motion Designer",
      company: "Freelance & Studio Projects",
      summary:
        "Produced dynamic video content for YouTube creators and social media brands.",
      highlights: [
        "Created high-retention YouTube edits and educational videos.",
        "Curated visual references with Shotdeck and Frameset.",
        "Implemented sound design and fast-turnaround revisions.",
      ],
    },
  ] as Web2ExperienceItem[],
  ctaTitle: "Need high-impact edits?",
  ctaCopy:
    "Ready to elevate your commercials, YouTube content, and reels with professional pacing and sound design.",
};

export const web3Data = {
  roleTitle:
    "Business Development, Collaboration and Partnership Manager",
  shortBio:
    "Web3 Business Development, Collaboration, and Partnership Manager with over 6 years of remote experience scaling networks, alpha communities, and digital collectible ecosystems since 2021. Currently managing partnerships and go-to-market growth at Insightblitz Network alongside long-term collaboration roles at TNC ALPHA and 1MINUTEWEB3. Proven track record across 16 Web3 organizations, connecting founders with strategic partners and engaged communities.",
  stats: [
    {
      value: "16",
      label: "Web3 organizations",
      detail:
        "Networks, alpha groups, BTC, ETH, and Robinhood communities, startup Web3 projects, and NFTs — also accepting other chains",
    },
    {
      value: "3",
      label: "Active roles",
      detail: "Insightblitz Network, TNC ALPHA, 1MINUTEWEB3",
    },
    {
      value: "6+ yrs",
      label: "In Web3",
      detail: "Remote partnerships and community since 2021",
    },
  ],
  pillars: [
    {
      title: "Business Development",
      summary:
        "Sourcing, qualifying, and closing strategic opportunities across Web3 networks and ecosystem partners.",
      tags: ["Deal Flow", "Outbound & Inbound", "Ecosystem Growth"],
    },
    {
      title: "Collaboration Management",
      summary:
        "Executing cross-community collaborations, alpha group activations, and launch partnerships end to end.",
      tags: ["Alpha Collabs", "Launch Campaigns", "Cross-Community"],
    },
    {
      title: "Partnership Management",
      summary:
        "Building long-term partner relationships, aligning shared deliverables, and sustaining mutual value.",
      tags: ["Partner Retention", "Co-Marketing", "Strategic Alignment"],
    },
    {
      title: "Community Leadership",
      summary:
        "Structuring active, high-trust communities through consistent communication and engagement.",
      tags: ["Community Ops", "Moderation", "Holder Engagement"],
    },
  ],
  experience: [
    {
      id: "insightblitz",
      role: "Partnership Management and Business Development",
      company: "Insightblitz Network",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Dec 2025 – Present",
      duration: "1 yr",
      logo: "/logos/web3/insightblitz.jpg",
      active: true,
      sector: "Networks & Alpha",
      handle: "@insightblitz_io",
      website: "https://insightblitz.io",
      badgeMetric: "$250M+ raised · 500+ Partners",
      summary:
        "Web3 Growth Marketing delivering all-in-one solutions from Development through GTM to Launch.",
      highlights: [
        "Supporting Web3 growth marketing solutions from development and GTM strategy through launch.",
        "Operating within an ecosystem network backed by $250M+ raised across client initiatives and 500+ partners.",
      ],
    },
    {
      id: "tnc-alpha",
      role: "Collaboration Manager",
      company: "TNC ALPHA",
      employmentType: "Part-time",
      locationType: "Remote",
      period: "Oct 2023 – Present",
      duration: "3 yrs 2 mos",
      logo: "/logos/web3/tnc-alpha.jpg",
      active: true,
      sector: "Networks & Alpha",
    },
    {
      id: "1minuteweb3",
      role: "Collaboration Manager",
      company: "1MINUTEWEB3",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Jun 2023 – Present",
      duration: "3 yrs 6 mos",
      logo: "/logos/web3/1minuteweb3.jpg",
      active: true,
      sector: "Networks & Alpha",
    },
    {
      id: "demonzbtc",
      role: "Collaboration Manager",
      company: "DemonzBTC",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Jan 2025 – Feb 2026",
      duration: "1 yr 2 mos",
      logo: "/logos/web3/demonzbtc.jpg",
      active: false,
      sector: "BTC & Collectibles",
    },
    {
      id: "mojo-monkeys",
      role: "Collaboration Manager",
      company: "Mojo Monkeys",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Dec 2024 – Jan 2025",
      duration: "2 mos",
      logo: "/logos/web3/mojo-monkeys.jpg",
      active: false,
      sector: "BTC & Collectibles",
    },
    {
      id: "memphisbtc",
      role: "Collaboration Manager",
      company: "MemphisBTC",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Sep 2024 – Nov 2024",
      duration: "3 mos",
      logo: "/logos/web3/memphisbtc.jpg",
      active: false,
      sector: "BTC & Collectibles",
    },
    {
      id: "fractal-robotica",
      role: "Collaboration Manager",
      company: "Fractal Robotica",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Jul 2024 – Sep 2024",
      duration: "3 mos",
      logo: "/logos/web3/fractal-robotica.png",
      active: false,
      sector: "BTC & Collectibles",
    },
    {
      id: "pozzle-planet",
      role: "Lead Community Manager",
      company: "Pozzle Planet",
      employmentType: "Full-time",
      locationType: "Remote",
      period: "Feb 2022 – Oct 2022",
      duration: "9 mos",
      logo: "/logos/web3/pozzle-planet.jpg",
      active: false,
      sector: "Community",
    },
  ] as Web3ExperienceItem[],
  ctaTitle: "Let's build partnerships that last.",
  ctaCopy:
    "Open to full-time Business Development, Collaboration, and Partnership Manager roles as well as freelance campaigns.",
};

export const aiVideoData = {
  roleTitle: "AI Video Creator",
  heroSubtitle:
    "Narrative AI films, brand commercials, continuous one-take sequences, and engineered prompt pipelines.",
  shortBio:
    "AI Video Producer and Prompt Engineer crafting narrative short films, luxury brand commercials, one-take action sequences, and 3D character series. Combining consistent character and world sheets in Midjourney, Seedream 5.5, and Seedance 2.5 with Kling AI, Omni, Happywan, Runway, Google Flow, ElevenLabs, Invideo AI, and 4K CapCut post-production.",
  contraWorkUrl: "https://contra.com/ebukaarcryppted/work",
  instagramUrl: "https://www.instagram.com/blu3aquafina/",
  stats: [
    {
      value: "20+",
      label: "Published AI builds",
      detail: "AI short films, brand commercials, and motion experiments on Contra & IG",
    },
    {
      value: "10M+",
      label: "Views & reach",
      detail: "Across AI films, reels, and creative workflows on Contra and Instagram",
    },
    {
      value: "15+",
      label: "GenAI tools in stack",
      detail:
        "Seedance, Kling, Omni, Happywan, Runway, Midjourney, Google Flow, ElevenLabs, Invideo, Cantina",
    },
    {
      value: "4K",
      label: "Master delivery",
      detail: "Rapid 480p concept drafts scaled to 4K color-graded final cuts",
    },
  ],
  projects: [
    {
      id: "christmas-ai-film",
      title: "Mr. Grimbles — Narrative Christmas AI Film",
      category: "Narrative & Action",
      highlight: "3.3K+ Contra Post Views",
      summary:
        "Four-clip narrative Christmas AI short film reimagining Santa in an SUV. Built with character, item, and location reference sheets in Seedream 5.5, drafted at 480p in Seedance 2.5, upscaled to 4K, and edited in CapCut Desktop.",
      tools: ["Seedream 5.5", "Seedance 2.5", "CapCut Desktop", "4K Upscale"],
      href: "https://contra.com/p/3qBobe23-creating-a-christmas-ai-film-with-cap-cut-and-seedance",
      secondaryHref: "https://contra.com/community/oGtVoYif-creating-a-christmas-ai-film-with",
      secondaryLabel: "Workflow Post",
    },
    {
      id: "hollywood-chase",
      title: "90-Second Hollywood Motorcycle Chase",
      category: "Narrative & Action",
      highlight: "Prompt Bible Architecture",
      summary:
        "100% AI-generated 90-second highway pursuit featuring two riders and five pursuers, directed with a structured prompt bible and strict spatial camera continuity rules.",
      tools: ["Seedance 2.5", "Prompt Engineering", "CapCut"],
      href: "https://contra.com/p/U3sbFEEL-i-made-a-90-sec-hollywood-style",
    },
    {
      id: "aureveil-luxury",
      title: "Aureveil: The Golden Awakening — Luxury Brand Ad",
      category: "Commercial & Brand",
      highlight: "ElevenLabs + IG Reel",
      summary:
        "Luxury handbag and perfume commercial campaign created through an automated ElevenLabs creative workflow for repeatable high-end product launches.",
      tools: ["ElevenLabs", "AI Commercial", "Brand Storytelling"],
      href: "https://contra.com/p/E2oUmXkl-this-is-how-i-used",
      secondaryHref: "https://www.instagram.com/reel/DYj04oLoh0e/",
      secondaryLabel: "Instagram Reel",
    },
    {
      id: "ashfall-onetake",
      title: "Ashfall — Continuous One-Take AI Short Film",
      category: "Narrative & Action",
      summary:
        "Post-apocalyptic continuous one-take AI short following two survivors escaping a downtown horde into a wide cinematic city skyline finale.",
      tools: ["Seedance 2.5", "One-Take Continuity", "CapCut"],
      href: "https://contra.com/p/qlLPZRFB-my-one-take-ai-film-created",
    },
    {
      id: "small-steps-kling",
      title: "Small Steps, Big Results — Cinematic Motivational Story",
      category: "Commercial & Brand",
      summary:
        "Collaborative AI cinematic narrative blending Google Flow scene generation, Kling AI camera motion, custom voiceover, and layered sound design.",
      tools: ["Google Flow", "Kling AI", "Voiceover", "Sound Design"],
      href: "https://contra.com/p/lePZEF7m-small-steps-big-results-i-created",
    },
    {
      id: "bioluminescent-octopus",
      title: "Storm Marina — Bioluminescent Creature Sequence",
      category: "Narrative & Action",
      summary:
        "Continuous storm-lit marina pursuit stitched seamlessly from two 30-second AI generations using shared prompt locking and visual consistency.",
      tools: ["Seedance 2.5", "CapCut Video Studio", "VFX Continuity"],
      href: "https://contra.com/p/3bM23gZA-a-giant-bioluminescent-octopus-hunts",
    },
    {
      id: "fluffy-zealot-cantina",
      title: "The Lemon-Sky Delivery — Starring Fluffy Zealot",
      category: "Character & Agent FX",
      summary:
        "End-to-end AI 3D character micro-series built on Cantina, designing original Cloud Courier character rigs and episodic pilot storytelling.",
      tools: ["Cantina", "AI 3D Character", "Micro-Series"],
      href: "https://contra.com/p/2bkQBBQE-meet-fluffy-zealot-starring-in",
    },
    {
      id: "invideo-stepped-bar",
      title: "Stepped 4-Bar Reveal & Staggered Splice FX",
      category: "Character & Agent FX",
      summary:
        "Engineered custom 4-stepped bar reveals, staggered horizontal/vertical splices, RGB split, zoom punches, and landing SFX using Invideo AI Agent Two.",
      tools: ["Invideo AI", "Agent Two", "Custom Transitions", "SFX"],
      href: "https://contra.com/p/ccvr2BkA-i-decided-to-test-agent",
    },
    {
      id: "do-not-watch-horror",
      title: "DO NOT WATCH — VHS Psychological Horror Short",
      category: "Narrative & Action",
      summary:
        "Found-footage paranormal horror short film combining eerie VHS AI visual generation with custom Renoise audio composition.",
      tools: ["AI Video", "Renoise", "Horror Soundscape"],
      href: "https://contra.com/p/lrkPU2LA-do-not-watch-a-woman-finds",
    },
  ] as AiVideoProjectItem[],
  pipeline: [
    {
      phase: "Stage 1 · World & Character Bible",
      tools: "Midjourney, Seedream 5.5 & Recraft",
      subtitle: "Visual Consistency & Reference Sheets",
      description:
        "Locking character faces, wardrobes, props, and locations with structured prompt bibles before generating motion.",
    },
    {
      phase: "Stage 2 · Scene & Motion Synthesis",
      tools: "Seedance 2.5, Kling, Omni, Happywan, Runway & Flow",
      subtitle: "Rapid 480p Drafts to Cinematic Shots",
      description:
        "Iterating camera movement, blocking, and continuous one-take transitions rapidly before upscaling approved takes.",
    },
    {
      phase: "Stage 3 · AI Audio & Agent Effects",
      tools: "ElevenLabs, Invideo AI & Renoise",
      subtitle: "Voiceover, Foley & Custom Visual Hooks",
      description:
        "Layering expressive AI voiceovers, commercial audio pipelines, agent-driven transition effects, and tactile sound design.",
    },
    {
      phase: "Stage 4 · 4K Editorial Finish",
      tools: "CapCut Video Studio, Premiere Pro & SVGator",
      subtitle: "4K Upscale, Pacing & Multi-Format Export",
      description:
        "Final timeline assembly, retention-focused trimming, color grading, motion graphics, and 4K delivery for Reels, YouTube, and ads.",
    },
  ] as AiWorkflowStage[],
  ctaTitle: "Need scroll-stopping AI video?",
  ctaCopy:
    "Available for narrative AI short films, luxury product commercials, high-retention AI reels, and end-to-end generative video workflows.",
};

export const aiEvaluatorData = {
  roleTitle: "AI Training & Evaluator",
  cvSubtitle: "AI Agent & Product Tester",
  heroSubtitle:
    "Training AI systems, evaluating LLM and multimodal outputs for Contra Network, and red-teaming autonomous agents.",
  shortBio:
    "I train AI models, evaluate real-world AI outputs for Contra Network, and test AI agents and products for reliability, safety, and production performance. My work covers human-in-the-loop output scoring, prompt evaluation, edge-case discovery, multi-agent tool-use workflows, RAG red-teaming, and regression testing across LLMs — turning vague agent behavior into clear, measurable failure modes and fixes.",
  contraProfileUrl: "https://contra.com/ebukaarcryppted/work",
  instagramUrl: "https://www.instagram.com/blu3aquafina/",
  stats: [
    {
      value: "-40%",
      label: "Agent error reduction",
      detail:
        "Identified and documented reproducible failure modes at Nova Labs that reduced agent error rate by 40%",
    },
    {
      value: "Contra",
      label: "Network AI Evaluator",
      detail:
        "Training AI systems and evaluating LLM, agent, and multimodal outputs against strict quality rubrics",
    },
    {
      value: "3",
      label: "AI Eval & QA roles",
      detail:
        "Contra Network, Nova Labs (AI Agent Tester), and BrightPath AI (QA Engineer, AI Systems)",
    },
    {
      value: "8+",
      label: "Core eval disciplines",
      detail:
        "Prompt eval, RLHF scoring, tool-use harnesses, red teaming, RAG audits, and regression checks",
    },
  ],
  capabilities: [
    {
      id: "contra-ai-training",
      title: "AI Training & Output Evaluation",
      summary:
        "Evaluating generative and agentic AI outputs on Contra Network using structured rubrics for instruction fidelity, factual accuracy, reasoning quality, and safety alignment.",
      deliverables: [
        "Contra Network QA",
        "RLHF & Preference Ranking",
        "Rubric Scoring",
      ],
    },
    {
      id: "agent-test-suites",
      title: "Autonomous Agent Test Suites",
      summary:
        "Designing structured test cases and scenario suites for autonomous AI agents covering tool calling, context memory retention, and multi-step task execution.",
      deliverables: ["Tool-Use Suites", "Memory Retention", "Multi-Step Tasks"],
    },
    {
      id: "red-teaming-rag",
      title: "Red Teaming & RAG Pipeline Audits",
      summary:
        "Executing adversarial red-team evaluations on conversational agents and RAG pipelines to uncover hallucinations, retrieval grounding gaps, and safety edge cases.",
      deliverables: ["Red Teaming", "RAG Grounding", "Safety & Policy QA"],
    },
    {
      id: "failure-mode-analysis",
      title: "Failure Mode Analysis",
      summary:
        "Translating ambiguous model failures into categorized, reproducible failure modes and actionable engineering reports — cutting production agent error rates by 40%.",
      deliverables: [
        "Failure Taxonomies",
        "40% Error Reduction",
        "Root-Cause Reports",
      ],
    },
    {
      id: "evaluation-harnesses",
      title: "Evaluation Metrics & Harnesses",
      summary:
        "Building repeatable evaluation harnesses that measure accuracy, hallucination rate, tool-selection precision, and end-to-end task completion across LLMs.",
      deliverables: [
        "Eval Harnesses",
        "Hallucination Rate",
        "Task Completion Metrics",
      ],
    },
    {
      id: "prompt-debugging-benchmarking",
      title: "Prompt Debugging & Benchmarking",
      summary:
        "Collaborating directly with AI engineers to debug system prompts, refine tool schemas, benchmark model releases, and automate regression checks.",
      deliverables: [
        "Prompt & Workflow Fixes",
        "Regression Checks",
        "Agent Benchmarking",
      ],
    },
  ] as SpecialtyItem[],
  expertise: [
    {
      name: "Prompt Engineering & Debugging",
      level: 96,
      category: "System Prompts & Workflow Alignment",
    },
    {
      name: "AI Training & Output Evaluation",
      level: 96,
      category: "Contra Network · Rubric & RLHF QA",
    },
    {
      name: "Agent Evaluation & Benchmarking",
      level: 95,
      category: "Tool Use, Memory & Multi-Step Harnesses",
    },
    {
      name: "Red Teaming & Safety Testing",
      level: 94,
      category: "Conversational Agents & RAG Pipelines",
    },
    {
      name: "Failure Mode Analysis",
      level: 94,
      category: "Root-Cause Taxonomy & Error Reduction",
    },
    {
      name: "Test Case Design & Edge Cases",
      level: 93,
      category: "Adversarial & Multi-Agent Scenarios",
    },
    {
      name: "Evaluation Metrics & Harnesses",
      level: 92,
      category: "Accuracy, Hallucination & Completion",
    },
    {
      name: "Automation & Regression Testing",
      level: 92,
      category: "LLM Model-Update Checks",
    },
  ] as SoftwareSkill[],
  methodology: [
    {
      phase: "Phase 1 · Test Case Design",
      tools: "Prompts, Tool Schemas & Edge Cases",
      subtitle: "Multi-Step Agent & RAG Scenario Suites",
      description:
        "Designing targeted test suites covering autonomous tool calls, memory persistence, retrieval grounding, and adversarial red-team prompts.",
    },
    {
      phase: "Phase 2 · AI Training & Output Scoring",
      tools: "Contra Network Human-in-the-Loop QA",
      subtitle: "Rubric Evaluation & Preference Ranking",
      description:
        "Scoring LLM and multimodal outputs for accuracy, hallucination rate, reasoning coherence, and instruction adherence.",
    },
    {
      phase: "Phase 3 · Failure Mode Taxonomy",
      tools: "Prompt & Workflow Debugging",
      subtitle: "Measurable Root Causes & Prompt Fixes",
      description:
        "Documenting repeatable failure patterns and partnering with engineers on prompt refinements and tool-calling fixes.",
    },
    {
      phase: "Phase 4 · Regression & Benchmarking",
      tools: "Automated Harnesses Across Model Updates",
      subtitle: "Continuous Quality & Drift Protection",
      description:
        "Running automated regression checks and cross-model benchmarks before shipping prompt, RAG, or foundation-model updates.",
    },
  ] as AiWorkflowStage[],
  experience: [
    {
      id: "contra-network-evaluator",
      period: "2025 – Present",
      role: "AI Trainer & Output Evaluator",
      company: "Contra Network",
      badge: "Contra Network",
      current: true,
      href: "https://contra.com/ebukaarcryppted/work",
      hrefLabel: "View Contra Profile",
      summary:
        "Training AI systems and evaluating generative, conversational, and agentic AI outputs across real-world workflows for Contra Network.",
      highlights: [
        "Evaluating AI outputs against structured quality rubrics covering factual accuracy, instruction fidelity, safety, and domain rigor.",
        "Curating human-in-the-loop training examples, pairwise output rankings, and gold-standard prompt-response benchmarks.",
        "Auditing multimodal, creative, and multi-step LLM responses to flag hallucinations, brittle reasoning, and formatting drift.",
        "Delivering clear, actionable evaluation annotations that improve downstream model reliability.",
      ],
    },
    {
      id: "nova-labs-agent-tester",
      period: "2025 – 2026",
      role: "AI Agent Tester",
      company: "Nova Labs",
      badge: "40% Error Reduction",
      summary:
        "Tested autonomous AI agents and products for real-world reliability, tool-use accuracy, and multi-step task completion.",
      highlights: [
        "Designed test suites for autonomous agents across tool use, memory retention, and multi-step tasks.",
        "Built evaluation harnesses measuring accuracy, hallucination rate, and end-to-end task completion.",
        "Identified and documented failure modes that reduced agent error rate by 40%.",
      ],
    },
    {
      id: "brightpath-ai-qa",
      period: "2025 – 2026",
      role: "QA Engineer (AI Systems)",
      company: "BrightPath AI",
      badge: "Red Team & RAG QA",
      summary:
        "Executed red-team testing, RAG pipeline audits, and automated regression checks across conversational AI products.",
      highlights: [
        "Ran red-team tests on conversational agents and retrieval-augmented generation (RAG) pipelines.",
        "Created automated regression checks to catch behavioral regressions across model updates.",
        "Collaborated with engineers on system prompt and tool-calling reliability improvements.",
      ],
    },
  ] as AiEvalExperienceItem[],
  ctaTitle: "Need rigorous AI training & agent evaluation?",
  ctaCopy:
    "Available for AI training, human-in-the-loop output evaluation, autonomous agent QA, red-teaming, and LLM regression testing.",
};
