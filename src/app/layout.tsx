import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { profile } from "@/content/profile";
import { getNavItems } from "@/lib/sections";
import { isLive } from "@/lib/links";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Extras } from "@/components/extras/Extras";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const fullName = `${profile.firstName} ${profile.lastName}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${fullName}` },
  description: site.description,
  authors: [{ name: fullName }],
  openGraph: {
    type: "website",
    siteName: fullName,
    title: site.title,
    description: site.description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: fullName }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.png"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0f" },
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
  ],
};

// Runs before first paint: applies the saved theme (and visitor tint, when the
// picker is on) so the page never flashes the wrong colours.
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t;${
  site.features.visitorPicker ? `var p=localStorage.getItem("visitor");if(p)d.dataset.persona=p;` : ""
}${
  // Cover the page until the intro mounts, so it doesn't flash first. CSS lifts
  // the cover after 4s regardless, so a failed script can't hide the site.
  site.features.intro
    ? `if(!sessionStorage.getItem("intro-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="1";`
    : ""
}}catch(e){}})()`;

// Accent overrides from site.ts, so the colour is set in exactly one place.
const accentCss = `:root,[data-theme="dark"]{--accent:${site.accent.dark};--accent-text:${site.accent.textDark}}[data-theme="light"]{--accent:${site.accent.light};--accent-text:${site.accent.textLight}}`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: fullName,
  url: site.url,
  jobTitle: profile.roles[0],
  description: profile.bio,
  ...(isLive(profile.email) ? { email: `mailto:${profile.email}` } : {}),
  sameAs: profile.socials.map((s) => s.url).filter(isLive),
  address: { "@type": "PostalAddress", addressLocality: profile.location },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const nav = getNavItems();
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <style dangerouslySetInnerHTML={{ __html: accentCss }} />
        <script
          type="application/ld+json"
          // Escape "<" so content can never close the script tag early.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body id="top" className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-accent px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header nav={nav} />
        <main id="main">{children}</main>
        <Footer nav={nav} />
        <Extras />
      </body>
    </html>
  );
}
