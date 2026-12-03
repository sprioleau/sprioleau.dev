import type { BodyContent } from "@/schemas/types";

/*
  Public career copy is versioned here so HTML and Markdown stay in sync.
  Sanity is the source for the hero, imagery, projects and every experience entry.
*/
export const professionalSummary =
  "Staff AI Product Engineer in Atlanta, GA, building production AI agents and the product experiences around them, with a background in visual design and 7+ years shipping customer-facing products across email, fintech and higher education.";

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
