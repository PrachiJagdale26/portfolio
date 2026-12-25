import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  // Your live address, no trailing slash. Used for SEO, sitemap and Open Graph.
  // Source: your Vercel domain or https://USERNAME.github.io/REPO
  url: "https://prachijagdale-portfolio.vercel.app",

  // Browser tab and search result title. Source: your name + target role.
  title: "Prachi Jagdale — Data Science and Machine Learning",

  // One or two sentences for search results and link previews. Source: resume summary.
  description:
    "Data Science undergraduate at RV University building machine learning, NLP and AI-powered web apps. Projects, internships and resume.",

  // The accent colour, in one place. `dark`/`light` fill buttons; `textDark`/`textLight`
  // are used for accent-coloured text and must stay readable on the page background.
  accent: {
    dark: "#2f5fe0",
    light: "#2450c8",
    textDark: "#7fa3ff",
    textLight: "#2450c8",
  },

  // Home page sections, top to bottom. Turn one off with enabled: false.
  // Section numbers (01 / PROOF …) recalculate automatically.
  sections: [
    { id: "hero", enabled: true },
    // "So far" (stats and the skills marquee): switched off at your request.
    { id: "proof", enabled: false },
    { id: "experience", enabled: true },
    { id: "work", enabled: true },
    // Off until you add working principles or testimonials.
    { id: "process", enabled: false },
    { id: "skills", enabled: true },
    // Off until you publish articles (writing.ts).
    { id: "writing", enabled: false },
    { id: "contact", enabled: true },
  ],

  // Optional extras, all off by default.
  // intro: kinetic type built from your roles, once per session.
  // visitorPicker: "Who's viewing?" screen that tailors the hero.
  // faq: a searchable FAQ panel answered from faq.ts.
  features: { intro: false, visitorPicker: false, faq: false },

  // Section labels, headlines and intros. Written in your own voice.
  copy: {
    proof: { label: "Proof", headline: "So far" },
    experience: { label: "Experience", headline: "Where I've worked" },
    work: {
      label: "Work",
      headline: "Things I've built",
      intro: "Machine learning systems, clinical NLP, analytics and full-stack AI apps. Most of the code is on GitHub.",
    },
    process: {
      label: "How I work",
      headline: "How I work",
    },
    skills: {
      label: "Skills",
      headline: "What I work with",
    },
    writing: {
      label: "Writing",
      headline: "Writing",
    },
    contact: { label: "Next steps", headline: "Let's talk." },
  },

  // Mono caption above the scrolling names, e.g. "Teams and tools I've worked with".
  proofCaption: "Tools I build with",

  // The huge outlined word in the contact section. Short words look best.
  contactWord: "Hello",

  // Order of the three hero buttons for each visitor type (only used with visitorPicker).
  heroButtonOrder: {
    recruiter: ["resume", "linkedin", "email"],
    manager: ["linkedin", "resume", "email"],
    engineer: ["email", "linkedin", "resume"],
    browsing: ["resume", "linkedin", "email"],
  },
};
