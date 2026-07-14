export interface Project {
  id: string;
  name: string;
  role: string;
  valueProposition: string;
  impact: string;
  posterInsight: string;
  posterImage: string;
  videoPoster: string;
  videoSrc: string;
  accentColor: string;
  slug: string;
  cta: string;
}

export const siteContent = {
  hero: {
    descriptor: "Product designer — Building at the intersection of Design and engineering.",
    headline: "I help founders turn ambitious ideas into products people trust, use, and pay for.",
    cta: "Let's talk",
    descriptors: [
      ["Product Designer", "Building at the intersection of Design & Engineering."],
      ["Product Designer", "Focused on Design Systems."],
      ["Product Designer", "Thinking in Systems, not screens."],
      ["Product Designer", "Helping founders turn ideas into products."],
      ["Product Designer", "Building with AI-assisted workflows."],
      ["Product Designer", "Exploring Design Engineering."],
      ["Product Designer", "Building products people actually use."],
    ],
  },
  about: {
    heading: "Thinking in systems, not just screens.",
    name: "I am Dasola Adebowale.",
    philosophy:
      "My work combines product thinking, human-centered design, and AI-accelerated workflows — while I continue expanding into design engineering to bridge the gap between design and implementation.",
    paragraphs: [
      "I'm a product designer based in Lagos, working at the intersection of design and engineering.",
      "I believe complexity is inevitable — confusion isn't. Every product I've built has been an exercise in translation: technical into plain, chaotic into structured, ambitious into usable.",
    ],
  },
  work: {
    heading: "Two products, built from nothing.",
    subtitle: "Different problems, the same instinct: make the invisible mechanism legible. Hover to see the decision behind each.",
    subtitleMobile: "Different problems, the same instinct: make the invisible mechanism legible. Tap to view each case study.",
    projects: [
      {
        id: "sitelytics",
        name: "Sitelytics",
        role: "Assistant Team Lead",
        valueProposition: "Turning technical SEO audits into guidance people actually act on.",
        impact: "Grew from zero to thousands of active sites by making complex data feel like a conversation.",
        posterInsight: "I turned the loading screen into a moment of reassurance — not decoration.",
        posterImage: "/assets/images/sitelytics/poster.jpg",
        videoPoster: "/assets/images/sitelytics-card-poster.jpg",
        videoSrc: "/assets/video/sitelytics-card.mp4",
        accentColor: "#FF7A5C",
        slug: "/work/sitelytics",
        cta: "View case study →",
      },
      {
        id: "prinstar",
        name: "Prinstar",
        role: "Founding Product Designer",
        valueProposition: "A print-on-demand marketplace where built-in accountability makes three-sided trust possible.",
        impact: "Shipped an MVP in two weeks; the accountability mechanism became the core of the product.",
        posterInsight: "Once a vendor commits, the timer starts and cannot be undone — accountability, built into the interaction.",
        posterImage: "/assets/images/prinstar/poster.jpg",
        videoPoster: "/assets/images/prinstar-card-poster.jpg",
        videoSrc: "/assets/prinstar/prinstar-card_2.mp4",
        accentColor: "#7C93FF",
        slug: "/work/prinstars",
        cta: "View case study →",
      },
    ],
  },
  navigation: {
    logo: "Dasola.",
    items: [
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" },
      { label: "Process", href: "#how-i-think" },
      { label: "Lab", href: "#lab" },
    ],
    cta: "Let's talk",
  },
  lab: {
    heading: "Lab",
    subtitle: "Building in public. One decision at a time.",
    intro: "I'm documenting my move from Product Design toward Design Engineering — not as a claim that I've arrived, but as a record of what I'm building, breaking, and learning along the way.",
    modules: [
      {
        id: "systems",
        title: "Thinking in Systems",
        tag: "systems map",
        body: "Every feature touches three others. I design for the whole graph, not just the node in front of me.",
      },
      {
        id: "engineering",
        title: "Design Engineering",
        tag: "implementation notes",
        body: "The closer I get to implementation, the better my designs become.",
      },
      {
        id: "ai",
        title: "AI-assisted Workflow",
        tag: "process",
        body: "AI handles breadth. I own depth and every final decision.",
      },
      {
        id: "experiments",
        title: "Experiments",
        tag: "prototype sketch",
        body: "Small bets. Fast loops. Things that might not work.",
      },
      {
        id: "notes",
        title: "Public Notes",
        tag: "learning log",
        body: "I share what I'm learning — not because it's finished, but because the process is the point.",
      },
    ],
  },
  footer: {
    role: "Founding Product Designer",
    meta: ["Designed by Dasola Adebowale.", "Built with modern web technologies.", "© 2026"],
  },
};
