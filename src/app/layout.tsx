import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Instrument_Sans, JetBrains_Mono, Mr_Dafoe, Patrick_Hand, Press_Start_2P } from "next/font/google";
import { profile } from "@/content/profile";
import { loaderBootScript } from "@/lib/intro";
import { siteUrl } from "@/lib/site";
import { Providers } from "@/components/ui/Providers";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-bricolage" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-instrument" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat" });
const dafoe = Mr_Dafoe({ subsets: ["latin"], weight: "400", variable: "--font-dafoe" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-jetbrains" });
const patrick = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--font-patrick" });
const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-pixel" });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: profile.seo.title,
  description: profile.seo.description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: profile.seo.title,
    description: profile.seo.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: profile.seo.title, description: profile.seo.description },
};

// Structured data so search engines can show the role, skills and profiles.
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl.href,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Rathinam Technical Campus, Anna University" },
  knowsAbout: profile.keywords,
  sameAs: [profile.links.linkedin, profile.links.github, profile.links.leetcode],
};

export const viewport: Viewport = { themeColor: "#f4f2ec" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [bricolage, instrument, caveat, dafoe, jetbrains, patrick, pixel].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        {/* "<" is escaped so the JSON can never close the script tag early. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }} />
        <script dangerouslySetInnerHTML={{ __html: loaderBootScript }} />
        <link rel="preload" as="image" href="/assets/avatar/head.webp" />
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
