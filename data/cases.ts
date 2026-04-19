export type CaseItem = {
  slug: string;
  title: string;
  category: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  process: string;
  credits: string;
};

export const cases: CaseItem[] = [
  {
    slug: "greenwich",
    title: "Greenwich",
    category: "Commercial / Motion + Post",
    role: "Creative Producer, Motion Lead, Compositing Supervision",
    summary:
      "Brand-driven campaign production connecting visual concept, motion design and post pipeline for multi-format delivery.",
    challenge:
      "Align concept quality with a tight schedule while managing multiple post vendors and changing client notes.",
    solution:
      "Built a shot-priority plan, unified look-dev references, and established a clear compositing review cadence.",
    process:
      "[Replace with your real process notes: boards, pre-vis, shot list logic, render and handoff workflow.]",
    credits: "[Replace with directors, agency, production company, post team.]"
  },
  {
    slug: "dom",
    title: "DOM",
    category: "Concept / Integrated Production",
    role: "Creative Producer, Concept Development",
    summary:
      "Visual concept and production framework for a storytelling-led digital launch with modular deliverables.",
    challenge:
      "Need for a cinematic visual language that remained practical for rollout across formats.",
    solution:
      "Defined a flexible narrative structure and coordinated motion/post resources around key hero assets.",
    process: "[Replace with your actual concept-to-delivery workflow.]",
    credits: "[Replace with full project credits.]"
  },
  {
    slug: "flowwow",
    title: "Flowwow",
    category: "Product Marketing / Motion",
    role: "Creative Producer, Motion Design",
    summary:
      "Performance-oriented visual campaign focused on product clarity and emotional rhythm in short-form assets.",
    challenge:
      "Balance conversion goals with a premium editorial look.",
    solution:
      "Created a restrained motion system and maintained consistency through a compact post pipeline.",
    process: "[Replace with your scene logic, editing and finishing steps.]",
    credits: "[Replace with names and teams.]"
  },
  {
    slug: "avito-tech",
    title: "Avito Tech",
    category: "Tech Brand / B2B Communication",
    role: "Creative Producer, Visual Concept",
    summary:
      "Content package translating complex technical narratives into clear motion-led communication.",
    challenge:
      "Explain technical depth without cluttered visuals or startup-style clichés.",
    solution:
      "Built an editorial visual hierarchy with focused pacing and clear information layers.",
    process: "[Replace with your actual collaboration and approval pipeline.]",
    credits: "[Replace with collaborators and departments.]"
  },
  {
    slug: "vk-tech",
    title: "VK Tech",
    category: "Corporate Motion / Launch Support",
    role: "Creative Producer, Post Coordinator",
    summary:
      "Launch-oriented motion package integrating campaign hero, product explainers and social cut-downs.",
    challenge:
      "Keep one visual system across different teams and deadlines.",
    solution:
      "Introduced unified design tokens for motion and a single review protocol for post iterations.",
    process: "[Replace with pre-production and delivery details.]",
    credits: "[Replace with final credit block.]"
  },
  {
    slug: "yandex",
    title: "Yandex",
    category: "Campaign / Visual Development",
    role: "Creative Producer, Motion + Compositing",
    summary:
      "Cross-channel visual concept and execution support for campaign films and still-based adaptation.",
    challenge:
      "Scale one visual narrative across film, social and static outputs.",
    solution:
      "Designed a modular shot strategy and compositing style bible to keep quality coherent.",
    process: "[Replace with your real production breakdown.]",
    credits: "[Replace with full team list.]"
  }
];
