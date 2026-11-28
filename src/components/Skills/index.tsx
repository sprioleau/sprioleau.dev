import { capabilityGroups, education } from "@/portfolio/profile";

export default function Skills({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className="skills">
      {capabilityGroups.map(({ title, skills }) => (
        <div
          key={title}
          className="skills__category"
        >
          <Heading className="skills__category-name">{title}</Heading>
          <p>{skills.join(" · ")}</p>
        </div>
      ))}
      <Heading className="skills__category-name">Education</Heading>
      {education.map(({ institution, detail }) => (
        <p key={institution}>
          <strong>{institution}</strong>
          <br />
          {detail}
        </p>
      ))}
    </div>
  );
}
