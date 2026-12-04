import { fetchContributions } from "@/libs/github";
import { client, queries } from "@/libs/sanity";
import { type FooterData } from "@/schemas/types";
import { devDemoOrigin, readClapOrigin } from "@/utils/clapBeacon";
import getClaps from "@/utils/getClaps";
import { headers } from "next/headers";
import Link from "next/link";
import FooterContent from "../FooterContent";
import FooterGlobe from "../FooterGlobe";
import PortableTextBlock from "../PortableTextBlock";

export default async function Footer() {
  const [footerContent, { contributions }, { data: claps }, headerList] = await Promise.all([
    client.fetch<FooterData>(queries.footer),
    fetchContributions(),
    getClaps(),
    headers(),
  ]);
  // Vercel IP-derived, city-level geolocation for the clap beacon. No IPs involved.
  // Dev previews don't run on Vercel, so fall back to a demo origin to keep the
  // beacon and globe roll demonstrable; production passes real headers only.
  const clapOrigin =
    readClapOrigin(headerList) ??
    (process.env.NODE_ENV === "production" ? null : devDemoOrigin());

  return (
    <footer className="footer">
      <div className="container">
        <FooterContent
          contributions={contributions}
          serverClapCount={claps ?? 0}
          clapOrigin={clapOrigin}
        >
          {footerContent.body.map(({ _key, children, markDefs }) => (
            <p key={_key} className="footer__message">
              <PortableTextBlock childrenContent={children} markDefs={markDefs} linksClass="shadow-link" />
            </p>
          ))}
        </FooterContent>
        <p className="footer__privacy"><Link href="/privacy" className="shadow-link">Privacy</Link></p>
      </div>
      <FooterGlobe />
    </footer>
  );
}
