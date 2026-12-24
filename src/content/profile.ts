import type { Profile } from "./types";

export const profile: Profile = {
  // Source: resume header.
  firstName: "Prachi",
  // Shown in italic and muted next to the first name. Source: resume header.
  lastName: "Jagdale",

  // Two to four short role titles. The hero rotates through them and the intro
  // uses them. Source: resume headline and key expertise.
  roles: ["Data Science", "Machine Learning", "AI web apps"],

  // available: false hides the green status pill. label is the pill text.
  // Set to true (and fill openTo) once you know what you're open to.
  availability: { available: false, label: "Available now" },

  // One line on what you're open to, e.g. "Data science internships from June 2027".
  // Empty hides the line.
  openTo: "",

  // City, country. Shown in the facts strip as "Based". Source: resume.
  location: "Bangalore, India",

  // What you do now. Shown as "Now". Source: resume education.
  currentRole: "B.Sc. (Hons) Data Science, RV University",

  // Two or three words for your focus area. Shown as "Focus". Source: resume summary.
  focus: "ML, NLP and GenAI",

  // Short bio under the hero, under 45 words, first person. Source: resume summary + GitHub.
  bio: "I'm a Data Science undergraduate at RV University. I build machine learning and NLP systems, from BioClinicalBERT models for ICD coding to real-time fraud scoring, plus the web apps and dashboards that put them in front of people.",

  // Longer bio for the About page, one string per paragraph. Source: resume + GitHub.
  longBio: [
    "I'm studying for a B.Sc. (Hons) in Data Science at RV University (2023–2027), with a CGPA of 9.53 and an academic scholarship in each year so far.",
    "My work splits between models and the software around them. I've fine-tuned BioClinicalBERT for ICD-9 coding, built a fraud-detection pipeline that retrains when an attacker changes tactics, and shipped full-stack apps with React, Node.js, FastAPI and Supabase.",
    "I've interned twice: at Thrive Together, building MERN web apps with AI features for client projects, and at RV University, on real-time facial emotion detection from video.",
  ],

  // Alternative hero summaries for each visitor type. Only used with the visitor picker.
  personaSummaries: {
    recruiter: "I'm a Data Science undergraduate at RV University (CGPA 9.53) with two internships, in AI web development and computer vision research.",
    manager: "I've built ML systems end to end: data, model, evaluation, and the app or dashboard that people actually use.",
    engineer: "Python, PyTorch and Transformers for models; React, Node.js, FastAPI and Supabase for the apps around them. Code is on GitHub.",
    browsing: "I'm a Data Science undergraduate at RV University. I build machine learning and NLP systems, from BioClinicalBERT models for ICD coding to real-time fraud scoring, plus the web apps and dashboards that put them in front of people.",
  },

  // Your photo in public/images/: a transparent WebP or PNG, square, head and
  // shoulders. Made from your 200 px photo: upscaled 4x and background removed.
  // A larger original (1000 px or more) would still look sharper.
  portrait: "/images/portrait.webp",
  portraitAlt: "Portrait of Prachi Jagdale",
  // "cutout" for a transparent image; "photo" frames a normal photo.
  portraitStyle: "cutout",

  // Public copy of your resume, with phone, address and personal details removed.
  resumeUrl: "/resume.pdf",

  // Public email address. Source: your choice (Dec 2026); the resume PDF still lists the university one.
  email: "prachijagdale05@gmail.com",

  // Source: resume links.
  socials: [
    { kind: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/prachi-jagdale-736005328/" },
    { kind: "github", label: "GitHub", url: "https://github.com/PrachiJagdale26" },
  ],
};
