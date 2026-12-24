import type { SkillGroup } from "./types";

// Skills grouped by category, shown as pills. No ratings.
// Source: resume "Key expertise" and the stacks in your GitHub repos.
export const skills: SkillGroup[] = [
  {
    category: "Machine learning and AI",
    items: ["Machine learning", "NLP", "Generative AI", "Transformers", "TensorFlow / Keras", "PyTorch", "OpenCV", "LightGBM"],
  },
  {
    category: "Data and analytics",
    items: ["Python", "SQL", "Data analysis", "Power BI", "Tableau", "Zoho Analytics"],
  },
  {
    category: "Web and deployment",
    items: ["JavaScript", "React", "Node.js", "Express", "FastAPI", "Supabase", "Streamlit", "Google Cloud Run", "Hugging Face Spaces", "Git and GitHub"],
  },
];
