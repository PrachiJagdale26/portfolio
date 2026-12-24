import type { Stat } from "./types";

// Up to four numbers that count up in the Proof section. Only use figures you
// can back up. Source: resume.
// value: the number. suffix: text after it, such as "+" or "%". label: what it counts.
export const stats: Stat[] = [
  { value: 9.53, label: "CGPA out of 10 at RV University" },
  { value: 3, label: "Academic scholarships, one each year" },
  { value: 2, label: "Internships, in AI web development and computer vision" },
  { value: 4, label: "Certifications, including Google Data Analytics" },
];

// Names that scroll in the marquee. Source: resume key expertise.
// Leave empty to hide the marquee.
export const marquee: string[] = [
  "Python",
  "SQL",
  "TensorFlow",
  "Hugging Face",
  "React",
  "Node.js",
  "Supabase",
  "Google Cloud Run",
  "Streamlit",
  "Power BI",
  "Tableau",
  "Zoho Analytics",
];
