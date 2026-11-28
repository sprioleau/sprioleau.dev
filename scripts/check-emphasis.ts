import {
  biography,
  biographyEmphasis,
  seniorEmphasis,
  seniorHighlights,
  staffEmphasis,
  staffHighlights,
} from "../src/portfolio/profile.ts";

/*
  Verifies that every emphasis span appears verbatim in the text it is meant to highlight,
  and that no highlight text contains double spaces. Run with: pnpm check:emphasis
*/
const groups = [
  { name: "staff", texts: staffHighlights, spans: staffEmphasis },
  { name: "senior", texts: seniorHighlights, spans: seniorEmphasis },
  { name: "biography", texts: biography, spans: biographyEmphasis },
];

const problems: string[] = [];

for (const { name, texts, spans } of groups) {
  if (texts.length !== spans.length) {
    problems.push(`${name}: ${texts.length} texts but ${spans.length} emphasis entries`);
  }
  texts.forEach((text, index) => {
    if (text.includes("  ")) problems.push(`${name}[${index}]: contains a double space`);
    (spans[index] ?? []).forEach((span) => {
      if (!text.includes(span)) problems.push(`${name}[${index}]: span not found: "${span}"`);
    });
  });
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log("All emphasis spans match their text.");
