import type { Job } from "./types";

// Your roles, newest first. Source: resume "Internships" section.
//
// company / role: as on your resume.
// start / end: "YYYY-MM"; end can be "present".
// location: city or "Remote".
// projects: short names of projects or domains, shown muted under the row.
// theme: one italic line that sums up the role.
// description: two or three sentences on what you did.
// highlights: optional bullets; only measured results.
// tags: technologies or skills, shown as pills.
// url: company website, or "" for none.

export const experience: Job[] = [
  {
    company: "Thrive Together",
    role: "Intern",
    start: "2025-02",
    end: "2025-05",
    // The resume doesn't say where this one was based; add it if you like.
    location: "",
    projects: ["Client web apps", "Chatbots", "API integrations"],
    theme: "AI features inside real client products.",
    description:
      "I designed and built MERN web applications with AI capabilities and API integrations for client projects. I worked across frontend, backend and the AI layer, and helped turn client requirements into working products, sometimes using Lovable AI to speed things up.",
    highlights: [],
    tags: ["MERN stack", "Chatbot development", "AI integration", "APIs"],
    // www.t2ai.ai did not respond when checked (Dec 2026); add it back once it is up.
    url: "",
  },
  {
    company: "RV University",
    role: "Research Intern",
    start: "2024-06",
    end: "2024-07",
    location: "Bangalore",
    projects: ["Facial emotion detection through video"],
    theme: "Teaching a model to read faces in real time.",
    description:
      "I developed a CNN that recognises human emotions from video frames in real time. I preprocessed a large facial-expression dataset, trained the model with TensorFlow/Keras and connected it to OpenCV for live detection.",
    highlights: ["Reached around 74% accuracy on the facial-expression dataset."],
    tags: ["Python", "TensorFlow / Keras", "CNN", "OpenCV", "Computer vision"],
    url: "",
  },
];
