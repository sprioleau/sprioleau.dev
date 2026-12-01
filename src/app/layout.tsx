import { Footer, Nav, SkipToMainContentLink, StructuredData } from "@/components";
import ToastContainer from "@/components/ToastContainer";
import { homepageViewport, personSchema, siteMetadata, websiteSchema } from "@/seo";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";

import "@/styles/styles.scss";

const inter = localFont({
  src: "../../public/fonts/inter-latin-regular.woff2",
  variable: "--font-inter",
  weight: "400",
});

const instrumentSerif = localFont({
  src: "../../public/fonts/instrument-serif-latin-400.woff2",
  variable: "--font-instrument-serif",
  weight: "400",
});

const plexMono = localFont({
  src: [
    { path: "../../public/fonts/ibm-plex-mono-latin-300.woff2", weight: "300" },
    { path: "../../public/fonts/ibm-plex-mono-latin-regular.woff2", weight: "400" },
  ],
  variable: "--font-plex-mono",
});

export const metadata = siteMetadata;
export const viewport = homepageViewport;
const isVercelDeployment = process.env.VERCEL === "1";

// Sets data-theme on <html> before first paint: stored choice, else system.
const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <div className="app">
          <SkipToMainContentLink />
          <Nav />
          <main id="main-content" className="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
        <ToastContainer />
        {isVercelDeployment && <Analytics />}
        {isVercelDeployment && <SpeedInsights />}
        <StructuredData structuredData={[personSchema, websiteSchema]} />
      </body>
    </html>
  );
}
