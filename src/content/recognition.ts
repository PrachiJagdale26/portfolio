import type { Recognition } from "./types";

// Awards, scholarships and certifications. Source: resume "Awards and
// scholarships", "Certifications" and "Extra-curricular activities".
// Shown in this order. year: leave out when the source gives no date.
export const recognition: Recognition[] = [
  // Publications (kind: "publication"). Source: resume "Publications" section (Dec 2026).
  {
    title: "A Two-Stage NLP Pipeline for Dataset Citation Provenance Classification in Scientific Literature",
    issuer: "CVMI 2026",
    kind: "publication",
    year: 2026,
    description: "Accepted and presented. With Dhyeykumar Patel, Balaji Mali and Ashwini Prasad S.",
  },
  {
    title: "Do Transformer Models Need Explicit Contextual Preprocessing for ICD Coding? An Empirical Study Using BioClinicalBERT",
    issuer: "8th International Conference on Computer and Communication Technologies",
    kind: "publication",
    description: "Accepted. With Dhyeykumar Patel, Balaji Mali and Ashwini Prasad S.",
  },
  {
    title: "Top-performing team, TechTank Hackathon",
    issuer: "RV College of Engineering (RVCE)",
    description: "Recognised for GI Connect, an AI-powered marketplace for GI artisans.",
  },
  {
    title: "Academic Scholarship, 2025–2026",
    issuer: "RV University",
    year: 2025,
  },
  {
    title: "Academic Scholarship, 2024–2025",
    issuer: "RV University",
    year: 2024,
  },
  {
    title: "Academic Scholarship, 2023–2024",
    issuer: "RV University",
    year: 2023,
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google, via Coursera",
    description: "Nine courses on preparing, processing, analysing and presenting data with spreadsheets, SQL, Tableau and Python.",
  },
  {
    title: "Data Visualization with Tableau",
    issuer: "Infosys Springboard",
  },
  {
    title: "Natural Language Processing Fundamentals",
    issuer: "Infosys Springboard",
  },
  {
    title: "Statistics & Data Analytics",
    issuer: "Udemy",
  },
];
