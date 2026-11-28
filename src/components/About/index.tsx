import { PortableTextBlock } from "@/components";
import { client, queries, urlFor } from "@/libs/sanity";
import { AboutData } from "@/schemas/types";
import Image from "next/image";
import { getBiographyBlocks } from "@/portfolio/profile";

export default async function About() {
  const aboutContent = await client.fetch<AboutData>(queries.about);
  const { mainImage } = aboutContent;
  const body = getBiographyBlocks();

  return (
    <>
      <div className="about__overview">
        <div className="about__bio">
          <div className="about__bio-text">
            {body.map(({ _key, children, markDefs }) => (
              <p key={_key}>
                <PortableTextBlock
                  childrenContent={children}
                  markDefs={markDefs}
                />
              </p>
            ))}
          </div>
        </div>
        <Image
          className="about__image"
          src={urlFor(mainImage).width(400).height(400).auto("format").url()}
          alt="San'Quan Prioleau headshot"
          width={350}
          height={350}
          sizes="(max-width: 450px) 75vw, 350px"
        />
      </div>
    </>
  );
}
