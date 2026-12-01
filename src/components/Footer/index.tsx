import { fetchContributions } from "@/libs/github";
import { client, queries } from "@/libs/sanity";
import { type FooterData, type SiteDetails } from "@/schemas/types";
import getClaps from "@/utils/getClaps";
import Link from "next/link";
import FooterContent from "../FooterContent";
import PortableTextBlock from "../PortableTextBlock";
import icons from "../Icons";

type SocialLink = { label: string; href: string; icon: React.ReactNode };

function socialLinks({ creator }: SiteDetails): SocialLink[] {
  const { gitHubUrl, linkedInUrl } = creator.links;
  const links: { label: string; href?: string; icon: React.ReactNode }[] = [
    { label: "GitHub", href: gitHubUrl, icon: icons.gitHub },
    { label: "LinkedIn", href: linkedInUrl, icon: icons.linkedIn },
  ];
  return links.filter((link): link is SocialLink => Boolean(link.href));
}

export default async function Footer() {
  const [footerContent, siteDetails, { contributions }, { data: claps }] = await Promise.all([
    client.fetch<FooterData>(queries.footer),
    client.fetch<SiteDetails>(queries.siteDetails),
    fetchContributions(),
    getClaps(),
  ]);

  return (
    <footer className="footer">
      <div className="container">
        <ul className="footer__social">
          {socialLinks(siteDetails).map(({ label, href, icon }) => (
            <li key={label}>
              <a
                aria-label={label}
                href={href}
                rel="noreferrer"
                className="shadow-link"
                target="_blank"
              >
                <span className="icon">{icon}</span>
              </a>
            </li>
          ))}
        </ul>
        <FooterContent contributions={contributions} serverClapCount={claps ?? 0}>
          {footerContent.body.map(({ _key, children, markDefs }) => (
            <p key={_key} className="footer__message">
              <PortableTextBlock childrenContent={children} markDefs={markDefs} linksClass="shadow-link" />
            </p>
          ))}
        </FooterContent>
        <p className="footer__privacy"><Link href="/privacy" className="shadow-link">Privacy</Link></p>
      </div>
    </footer>
  );
}
