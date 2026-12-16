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
  priority: "web2" | "web3" | "both";
}

export const profileData = {
  displayName: "ebukaar",
  fullName: "Ebuka Chinemerem",
  email: "ebukakaus567@gmail.com",
  location: "Remote, UTC +1",
  regionLabel: "Remote / Worldwide",
  availability: "Open to full-time roles and freelance projects",
  resumeUrl: "/Ebuka-Chinemerem-Resume.pdf",
  web2Title: "Full-Stack Video Editor",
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
    priority: "web2",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@blu3aquafina",
    href: "https://www.instagram.com/blu3aquafina/",
    priority: "web2",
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
