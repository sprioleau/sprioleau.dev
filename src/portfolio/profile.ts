import type { BodyContent, Experience } from "@/schemas/types";

/*
  Public career copy is versioned here so HTML and Markdown stay in sync.
  Sanity remains the source for the hero, imagery, projects, and earlier role highlights.
*/
export const professionalSummary =
  "Staff AI Product Engineer building production AI agents and the product experiences around them, with a background in visual design and 7+ years shipping customer-facing products across email, fintech and higher education.";

export const biography = [
  "I'm a Staff AI Product Engineer with a background in visual design. I love building products that make complex technology feel simple.",
  "At Mailchimp, I build AI agents and the experiences that bring them to life. I've taken ideas from hackathon prototypes to production, built the foundations for real-time collaboration between humans and AI agents, and shipped AI features used by thousands of customers.",
  "I'm also fascinated by how AI is changing the way we build software. Much of my day involves directing agents, designing ways for them to verify their own work, and helping them solve complex engineering problems independently over hours or days.",
  "I started as a drilling engineer at Chevron while running a graphic design business. Engineering taught me to work through complex problems; design taught me to care about how solutions look, feel, and work for people. In 2019, I brought those disciplines together through software engineering at Dartmouth College, followed by Mikinok Enterprises (formerly BlueChip Financial) and Mailchimp.",
  "Outside of work, I'm building Flock, where I'm exploring what it looks like for humans and AI agents to be creative partners. I care deeply about what I build, how it feels to use, and how well it works.",
];

export const biographyEmphasis = [
  ["Staff AI Product Engineer", "make complex technology feel simple"],
  ["build AI agents", "real-time collaboration between humans and AI agents"],
  ["directing agents", "verify their own work"],
  ["drilling engineer at Chevron", "graphic design business"],
  ["humans and AI agents to be creative partners"],
] as const;

export const capabilityGroups = [
  {
    title: "AI & Agentic Systems",
    skills: [
      "AI Product Engineering",
      "AI Agents",
      "Multi-Agent Orchestration",
      "Long-Horizon Agent Workflows",
      "Tool Calling & Agent Skills",
      "AI Evaluation & LLM-as-a-Judge",
      "Deterministic Validation",
      "Model Context Protocol (MCP)",
      "Claude Code",
      "Vercel AI SDK",
    ],
  },
  {
    title: "Software Engineering & Architecture",
    skills: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "React",
      "Next.js",
      "Full-Stack Development",
      "API Development",
      "Schema-Driven Architecture",
      "Zod",
      "Streaming Interfaces",
      "Automated Testing",
      "Playwright",
      "Observability",
      "Performance Optimization",
    ],
  },
  {
    title: "Product & Design",
    skills: [
      "Product Engineering",
      "Visual Design",
      "User Experience",
      "Design Systems",
      "Figma",
      "Human/Agent Collaboration",
      "Technical Leadership",
    ],
  },
] as const;

export const education = [
  {
    institution: "University of Texas at Austin",
    detail: "Bachelor of Science in Mechanical Engineering; minor in Business Foundations (2007–2011).",
  },
  { institution: "Dartmouth College", detail: "CS-52: Full-stack Web Development course (March–June 2021)." },
] as const;

export const staffHighlights = [
  "Took Mailchimp's natural-language email editing agent from a hackathon prototype to a generally available Node/TypeScript service that replaced the legacy Python agent, owning orchestration, tool definitions, skills and execution infrastructure.",
  "Cut in-editor AI edit latency from ~40s to ~8s (80% latency reduction) by routing editor requests directly to the editing agent, skipping the general agent harness's routing, prompt-enrichment, summary and next-action steps, and moving the agent to Node/TypeScript.",
  "Architected a schema-driven editing SDK and streamed edit operations so customers and AI agents edit the same email simultaneously; changes land every few seconds and the editor never locks.",
  "Cut tool-definition tokens by over 99% for AI email generation by adding a mode parameter to the agent API: compose mode loads only its own tools and fills designer-made sections instead of loading schemas for 25+ block types.",
  "Cut median AI email build time by 14% (planning p90 −34%) after traces showed full re-plans triggered by a length check the model was never told about; gave the model the missing constraint and verified the fix by replaying production requests.",
  "Reduced email editor crashes by 25% within about 24 hours of crashes becoming a team priority, contributing to a peak crash rate drop from over 200 to under 15 per hour.",
  "Built an agent-native email editor from scratch in which AI-generated sections stream in live, using designer-crafted layouts and reusable editing infrastructure.",
  "Improved engineering practices across teams by introducing reusable AI skills, automated product demos, and standardized PR documentation and testing workflows.",
  "Developed long-horizon, multi-agent workflows using Claude Code, enabling agents to work independently for hours or days through parallel execution, automated verification, independent LLM judges, and quality gates.",
];

export const seniorHighlights = [
  "Grew in-editor \"Refine with AI\" image generation from a prototype into a launched feature handling ~19,800 generations per month, spotlighted at the September 2025 Mailchimp Innovation Council.",
  "Built Mailchimp's first natural-language email editing prototype within a week during an internal hackathon, establishing the foundation for what became a production AI agent service.",
  "Proposed an action-based approach to AI editing that replaced whole-document generation with individual, executable editing operations, laying the groundwork for real-time human/agent collaboration.",
  "Built Mailchimp's first reusable email document schema as a TypeScript/Zod library, adding runtime validation that became the foundation for reliable AI-generated email content.",
  "Designed and shipped a cross-team Node/TypeScript document validation API, enabling engineering teams outside the TypeScript ecosystem to reliably generate compatible email documents.",
  "Delivered an in-editor campaign renaming feature used 32,000 times per week, after Fullstory behavioral analytics revealed severe friction (~100 users \"rage clicking\" in a single month).",
];

/*
  Each entry lists exact spans of the bullet at the same index. Every span must be found in
  its bullet verbatim; src/portfolio/profile.test.ts enforces this.
*/
export const staffEmphasis = [
  ["generally available Node/TypeScript service"],
  ["80% latency reduction"],
  ["edit the same email simultaneously", "the editor never locks"],
  ["over 99%"],
  ["14%", "planning p90 −34%"],
  ["25%", "over 200 to under 15 per hour"],
  ["agent-native email editor from scratch", "stream in live"],
  ["reusable AI skills", "standardized PR documentation and testing workflows"],
  ["long-horizon, multi-agent workflows", "independently for hours or days"],
] as const;

export const seniorEmphasis = [
  ["\"Refine with AI\" image generation", "~19,800 generations per month"],
  ["first natural-language email editing prototype within a week"],
  ["individual, executable editing operations", "real-time human/agent collaboration"],
  ["first reusable email document schema", "runtime validation"],
  ["cross-team Node/TypeScript document validation API"],
  ["used 32,000 times per week"],
] as const;

function emphasizeBlock(block: BodyContent, phrases: readonly string[]): BodyContent {
  return {
    ...block,
    children: phrases
      .reduce(
        (children, phrase, phraseIndex) =>
          children.flatMap((span) =>
            span.text.split(phrase).flatMap((text, index) => [
              ...(index > 0
                ? [
                    {
                      ...span,
                      _key: `${span._key}-${phraseIndex}-${index}-em`,
                      text: phrase,
                      marks: [...span.marks, "em"],
                    },
                  ]
                : []),
              { ...span, _key: `${span._key}-${phraseIndex}-${index}`, text },
            ])
          ),
        block.children
      )
      .filter(({ text }) => text.length > 0),
  };
}

export function textBlock(text: string, index: number): BodyContent {
  return {
    _key: `profile-${index}`,
    _type: "block",
    style: "normal",
    markDefs: [],
    children: [{ _key: `text-${index}`, _type: "span", marks: [], text }],
  };
}

export function getBiographyBlocks() {
  const blocks = biography.map((paragraph, index) => {
    const block = textBlock(paragraph, index);
    if (!paragraph.includes("Flock")) return block;
    const [before, after] = paragraph.split("Flock");
    return {
      ...block,
      markDefs: [{ _key: "flock", _type: "link", href: "https://flockto.email" }],
      children: [
        { _key: "before", _type: "span", marks: [], text: before },
        { _key: "flock", _type: "span", marks: ["flock"], text: "Flock" },
        { _key: "after", _type: "span", marks: [], text: after },
      ],
    };
  });
  return blocks.map((block, index) => emphasizeBlock(block, biographyEmphasis[index]));
}

const mikinokName = "Mikinok Enterprises (formerly BlueChip Financial)";
const legacyMikinokName = "BlueChip Financial";

/*
  Sanity may still store the pre-rename employer name, so matching accepts both names
  and the displayed name is normalized to the current one.
*/
const careerUpdates = [
  {
    employer: "Intuit Mailchimp",
    title: "Staff Software Engineer",
    from: "2026-02-01",
    to: undefined,
    isCurrent: true,
    summary:
      "Building AI agents and AI-powered product experiences, with a focus on making collaboration between humans and agents feel natural.",
    highlights: staffHighlights,
    emphasis: staffEmphasis,
  },
  {
    employer: "Intuit Mailchimp",
    title: "Senior Software Engineer",
    from: "2024-06-01",
    to: "2026-02-01",
    isCurrent: false,
    summary:
      "Built customer-facing AI products and laid the technical foundations for Mailchimp's next generation of AI-powered editing experiences.",
    highlights: seniorHighlights,
    emphasis: seniorEmphasis,
  },
  {
    employer: mikinokName,
    title: "Senior Frontend Engineer",
    from: "2024-01-01",
    to: "2024-05-01",
    isCurrent: false,
  },
  {
    employer: mikinokName,
    title: "Frontend Engineer",
    from: "2022-08-01",
    to: "2024-01-01",
    isCurrent: false,
  },
  { employer: "Dartmouth College", title: "Frontend Engineer", from: "2019-01-01", to: "2022-08-01", isCurrent: false },
  { employer: "Chevron", title: "Drilling Engineer", from: "2012-01-01", to: "2018-10-01", isCurrent: false },
];

function highlightBlocks(highlights: string[], emphasis: readonly (readonly string[])[] = []) {
  return highlights.map((text, index) => ({
    ...emphasizeBlock(textBlock(text, index), emphasis[index] ?? []),
    listItem: "bullet",
    level: 1,
  }));
}

/*
  Bridges Sanity-sourced bullets (Mikinok, Dartmouth, Chevron) to the resume wording until the
  CMS documents are updated. Once Sanity matches, none of these patterns are found and the
  replacements do nothing.
*/
const sanityTextFixes: readonly (readonly [string, string])[] = [
  ["6,000 visitors per week (Dartmouth's 2nd-most visited site)", "5,800 visitors per week (2nd-most visited site at Dartmouth)"],
  ["test suite using vitest/TypeScript", "test suite using Vitest/TypeScript"],
  ["user interface UI design", "UI design"],
  ["modern visual design, improved performance and better UX", "modern visual design and better UX, improving page load times by 10%"],
  ["Typescript", "TypeScript"],
  ["in the gulf of Mexico", "in the Gulf of Mexico"],
  ["Conduct data analysis", "Conducted data analysis"],
];

function applySanityTextFixes<T extends { children: { text: string }[] }>(blocks: T[]): T[] {
  return blocks.map((block) => ({
    ...block,
    children: block.children.map((span) => ({
      ...span,
      text: sanityTextFixes.reduce((text, [from, to]) => text.split(from).join(to), span.text),
    })),
  }));
}

export function getCareerExperience(entries: Experience[]): Experience[] {
  const experience = entries.map((entry) => {
    const entryEmployerName = entry.employer?.name === legacyMikinokName ? mikinokName : entry.employer?.name;
    const update = careerUpdates.find(
      ({ employer, title }) => employer === entryEmployerName && title === entry.jobTitle
    );
    if (!update) return { ...entry, workHighlights: applySanityTextFixes(entry.workHighlights) };
    return {
      ...entry,
      employer: entry.employer ? { ...entry.employer, name: update.employer } : entry.employer,
      fromDate: update.from,
      toDate: update.to,
      currentlyInRole: update.isCurrent,
      summary: update.summary,
      workHighlights: update.highlights
        ? highlightBlocks(update.highlights, update.emphasis)
        : applySanityTextFixes(entry.workHighlights),
    };
  });
  const template = entries.find(({ employer }) => employer?.name === "Chevron");
  if (template && !experience.some(({ employer }) => employer?.name === "Studio 1816 Designs")) {
    experience.push({
      ...template,
      _id: "studio-1816-designs",
      jobTitle: "Graphic Designer",
      label: "Graphic Designer",
      location: "Houston, TX",
      employer: { ...template.employer, name: "Studio 1816 Designs", webAddress: "", logo: undefined, localLogoSrc: "/images/studio1816designs_logo_white.svg" },
      fromDate: "2014-01-01",
      toDate: "2020-01-01",
      currentlyInRole: false,
      workHighlights: highlightBlocks([
        "Operated a design business, managing client onboarding, project scope, invoicing, and contracts.",
        "Delivered logos, typefaces, and company branding for clients across industries.",
      ]),
    });
  }
  return experience.sort((a, b) => b.fromDate.localeCompare(a.fromDate));
}
