import type { Project } from "./types";

// Your projects, in the order you want them shown. Source: resume "Projects"
// and the GitHub READMEs. Each one gets a page at /work/<slug>/.
//
// slug: URL segment, lowercase-with-dashes, unique.
// title, year (leave out if unknown), category, company (or "Personal").
// summary: under 25 words, what it is.
// outcome: one line for the card; a measured result, or what it does.
// role, timeline, stack.
// problem / approach / result: a short paragraph each for the case study.
// cover: 1600×1000 image in public/images/projects/. gallery: extra images.
// repoUrl / demoUrl: links, or "" to hide.
// featured: true shows it on the home page; the rest appear on /work/.

const cover = (n: number, alt: string) => ({ src: `/images/projects/cover-${n}.svg`, alt });

export const projects: Project[] = [
  {
    slug: "gi-connect",
    title: "GI Connect",
    year: 2025,
    category: "Full-stack",
    company: "Team project",
    summary: "An AI-powered marketplace for 370+ Geographical Indication (GI) crafts, connecting artisans directly with buyers, with a role-aware chatbot.",
    outcome: "Among the top-performing teams at RVCE's TechTank Hackathon.",
    role: "Full-stack developer, team of 4",
    timeline: "Mar–Sep 2025",
    stack: ["React", "Node.js", "Express", "Supabase", "PostgreSQL", "Tailwind CSS", "Vertex AI (Gemini)", "Google Cloud Run"],
    problem: "GI artisans make products tied to a region, but have few direct ways to sell them online and often depend on intermediaries.",
    approach:
      "We built a marketplace with separate customer, vendor and admin workflows. I worked on backend APIs in Node.js/Express, a role-aware chatbot on Vertex AI (Gemini), Supabase auth, database, storage and edge functions, and AI-assisted listings that use Vertex AI Vision and image generation to suggest descriptions, categories and prices and make 5 images per product. Backend services run on Google Cloud Run.",
    result: "A working, deployed marketplace covering 370+ GI crafts, with a live demo and a demo video (youtu.be/gy_M_kmB63k). The chatbot answers in 1–2 seconds, AI listings cut vendor onboarding effort by about 70%, and selling direct reduces reliance on intermediaries by up to 50%. The team was recognised among the top-performing teams at TechTank Hackathon, organised by RVCE.",
    // Cover: a tour of the live site (Dec 2026): hero, Heritage Products, Best Sellers.
    cover: { src: "/images/projects/gi-connect-poster.webp", alt: "GI Connect home page: 'Authentic Products from Local Makers' over a crafts film, followed by GI-tagged product listings" },
    coverVideo: "/videos/gi-connect-tour.mp4",
    gallery: [],
    repoUrl: "",
    demoUrl: "https://gi-connectivity.lovable.app/",
    featured: true,
  },
  {
    slug: "clinicalcodeassist",
    title: "ClinicalCodeAssist",
    year: 2026,
    category: "Clinical NLP",
    company: "Personal",
    summary: "Predicts ICD-9 codes from hospital discharge summaries with BioClinicalBERT, highlights the supporting evidence, and routes uncertain cases to a human coder.",
    outcome: "Explainable ICD-9 coding for the top 50 codes, live on Hugging Face Spaces.",
    role: "Solo project",
    timeline: "2026",
    stack: ["Python", "BioClinicalBERT", "Transformers", "PyTorch", "Streamlit", "Hugging Face Spaces", "MIMIC-III"],
    problem: "Medical coders read long discharge summaries to assign ICD codes. A model can help, but only if coders can see why it chose a code and know when not to trust it.",
    approach:
      "I fine-tuned BioClinicalBERT on MIMIC-III for multi-label prediction over the top 50 ICD-9 codes. Attention weights from the last layer highlight the clinical evidence for each code. A confidence score routes each note to auto-approve, human review or manual coding, and every decision is written to an append-only audit log.",
    result: "A three-panel Streamlit coding workstation, deployed on Hugging Face Spaces, with real-time inference, workflow status and human-in-the-loop verification.",
    // Cover: the live Hugging Face app running its built-in demo case (Dec 2026).
    cover: { src: "/images/projects/clinicalcodeassist-poster.webp", alt: "ClinicalCodeAssist coding a demo discharge summary: highlighted evidence, ICD-9 predictions with confidence bars, and a review-required status" },
    coverVideo: "/videos/clinicalcodeassist-demo.mp4",
    gallery: [],
    repoUrl: "https://github.com/PrachiJagdale26/ClinicalCodeAssist",
    demoUrl: "https://huggingface.co/spaces/PrachiJagdale/clinicalcodeassist",
    featured: true,
  },
  {
    slug: "tripwire",
    title: "Tripwire",
    year: 2026,
    category: "ML systems",
    company: "Personal",
    summary: "Real-time fraud detection tested against a red-team simulator: it scores a transaction stream, explains decisions, and retrains when attackers adapt.",
    outcome: "After an automatic retrain, the adaptive attacker went from 4.8% caught to 100%.",
    role: "Solo project",
    timeline: "2026",
    stack: ["Python", "Kafka", "Feast", "Redis", "LightGBM", "SHAP", "Postgres", "Prometheus", "Grafana"],
    problem: "Fraud models are usually tested on a fixed dataset. Real attackers change tactics once they get caught, and the system's own dependencies fail.",
    approach:
      "A simulator runs fraud campaigns (card testing, account takeover, mule rings and an attacker that adapts) against a streaming pipeline: Kafka to Feast/Redis features to a LightGBM model with SHAP explanations. A drift alert triggers retraining, a shadow test, and promotion of the new model. Chaos tests check that it degrades gracefully.",
    result:
      "In the recorded run on the cover (19 Dec 2026), the attacker pushed the old model's catch rate to 0% at its peak. After the drift alert, the challenger caught 524 of 529 labelled frauds in shadow versus 0 for the old model, and once promoted it caught 100% of the attack. Scoring p99 was 10.8 ms at 200 transactions per second and 18.6 ms at 1,000. These numbers come from simulated attacks, not real fraud.",
    // Cover: the site's replay of the recorded 19 Dec 2026 demo run, at 30x.
    cover: { src: "/images/projects/tripwire-replay-poster.webp", alt: "Tripwire replay: six acts from normal traffic to recovery, with live catch rate and drift charts" },
    coverVideo: "/videos/tripwire-replay.mp4",
    gallery: [],
    repoUrl: "https://github.com/PrachiJagdale26/tripwire",
    demoUrl: "https://prachijagdale26.github.io/tripwire/",
    featured: true,
  },
  {
    slug: "overlap",
    title: "Overlap",
    year: 2026,
    category: "Research tools",
    company: "Personal",
    summary: "An LLM research assistant for quantum physics papers: finds research gaps, checks their novelty, drafts experiment plans and verifies them in Qiskit.",
    outcome: "Every extracted claim is tied to a quote verified in the source paper.",
    role: "Solo project",
    timeline: "2026",
    stack: ["Python", "Streamlit", "LangGraph", "Gemini", "Qiskit", "ChromaDB", "SQLite"],
    problem: "LLMs readily invent 'open problems' and citations, and similarity scores get presented as novelty. In quantum computing, a wrong experiment plan can look right to a reader.",
    approach:
      "Overlap collects papers from OpenAlex, arXiv and Crossref, extracts claims only when a supporting quote checks out, and proposes gaps from verified statements. Novelty is a recorded multi-source search with fixed rules. Plans need the researcher's approval, then run as Qiskit statevector and noise simulations.",
    result: "A 17-section report in which every statement is labelled by its source. On synthetic sample papers it recovered all 5 planted gaps; extraction and gap quality are not yet measured.",
    // Cover: a tour of the live app (Dec 2026): the literature database, then two
    // stored benchmark verifications, one whose claims hold and one whose don't.
    cover: { src: "/images/projects/overlap-poster.webp", alt: "Overlap verifying a Bell-state proposal: simulated vs claimed probabilities, the circuit, and fidelity 1.000" },
    coverVideo: "/videos/overlap-tour.mp4",
    gallery: [],
    repoUrl: "https://github.com/PrachiJagdale26/quantum-experiment-verification",
    demoUrl: "https://overlap-h0v2.onrender.com/",
    featured: true,
  },
  {
    slug: "turnstile",
    title: "Turnstile",
    year: 2026,
    category: "Full-stack",
    company: "Personal",
    summary: "A ticket booking app built test-first: browse and filter events, book and cancel seats, with an admin side for managing events.",
    outcome: "99 backend tests at 96% line coverage, plus 43 frontend tests.",
    role: "Solo project",
    timeline: "2026",
    stack: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript", "Tailwind CSS", "pytest", "Vitest"],
    problem: "Booking systems have many small rules (sold-out events, cancellations, seat limits, admin-only actions) that are easy to break without noticing.",
    approach:
      "I built it test-first: each feature starts as failing tests, then the code that makes them pass. The FastAPI backend uses JWT auth and SQLAlchemy; the React and TypeScript frontend shows events as colour-coded ticket stubs with search and filters.",
    result: "A deployed app with a live demo. Every rule in the brief has its own backend tests; the backend suite has 99 tests at 96% line coverage.",
    // Cover: the app's own code run locally with its seed-demo events (Dec 2026),
    // since the live site needs a login: sign in, browse, filter, open a booking.
    cover: { src: "/images/projects/turnstile-poster.webp", alt: "Turnstile's 'What's on' page: events shown as colour-coded ticket stubs with prices and dates" },
    coverVideo: "/videos/turnstile-tour.mp4",
    gallery: [],
    repoUrl: "https://github.com/PrachiJagdale26/event-ticket-booking",
    demoUrl: "https://turnstile-tickets.onrender.com/",
    featured: true,
  },
  {
    slug: "unbiashire",
    title: "UnbiasHire",
    year: 2026,
    category: "ML systems",
    company: "Personal",
    summary: "Measures whether an LLM scores identical resumes differently when only the name changes, then reduces that gap with a LoRA adapter.",
    outcome: "Audits and unlearns name-based bias in LLM resume screening.",
    role: "Solo project",
    timeline: "2026",
    stack: ["Python", "PyTorch", "QLoRA", "Transformers", "Qwen 2.5", "Llama 3.1"],
    problem: "LLMs are used to screen candidates, and the same resume with a different name can get a different score.",
    approach:
      "It generates counterfactual resumes that change one signal (name, pronouns, career-gap wording, affiliation) and reads the model's score as an expected value over digit tokens. A bandit picks which groups to train on, and QLoRA training balances consistency, merit ranking and closeness to the base model.",
    result: "The data generator, metrics, audit, bandits and training loop are built and tested on CPU. It has not been run on a full-size model yet, so there are no bias numbers to report.",
    cover: cover(2, "Abstract cover for UnbiasHire"),
    gallery: [],
    repoUrl: "https://github.com/PrachiJagdale26/UnbiasHire-Unlearning-bias-in-hiring-models",
    demoUrl: "",
    featured: true,
  },
  {
    slug: "recruitment-analytics-dashboard",
    title: "Recruitment Analytics Dashboard",
    category: "Analytics",
    company: "Personal",
    summary: "A 4-page Zoho Analytics dashboard that combines 6 recruitment datasets to track hiring KPIs, funnel conversion, interviews and offers.",
    outcome: "Finds bottlenecks across recruitment stages from 6 combined datasets.",
    role: "Solo project",
    timeline: "",
    stack: ["Zoho Analytics", "SQL", "Python", "Data cleaning"],
    problem: "Recruitment data sat in several inconsistent sources, making it hard to see where candidates drop out of the hiring process.",
    approach:
      "I cleaned and transformed the source data, used SQL to analyse each recruitment stage, and designed KPI cards and comparison charts across four dashboard pages.",
    result: "An interactive dashboard covering hiring KPIs, candidate funnel conversion, interview performance and offer outcomes.",
    cover: cover(3, "Abstract cover for Recruitment Analytics Dashboard"),
    gallery: [],
    repoUrl: "",
    demoUrl: "",
    featured: false,
  },
  {
    slug: "clinicalbert-icd-research",
    title: "Enhancing ClinicalBERT for ICD Coding",
    year: 2026,
    category: "Clinical NLP",
    company: "Research",
    summary: "A study of whether negation-aware or section-aware preprocessing improves ClinicalBERT at predicting ICD codes from clinical notes.",
    outcome: "Plain ClinicalBERT did best: micro F1 30.32 vs 29.03 and 21.32.",
    role: "Researcher",
    timeline: "2026",
    stack: ["Python", "PyTorch", "Transformers", "ClinicalBERT", "scikit-learn", "MIMIC"],
    problem: "It wasn't clear whether ClinicalBERT benefits from being told explicitly about negations ('denies chest pain') or note sections.",
    approach:
      "I fine-tuned three versions on discharge summaries (baseline, negation-aware and section-aware) and compared them on micro and macro precision, recall and F1, and Hamming loss, with error analysis.",
    result: "The baseline scored best (micro F1 30.32, macro F1 9.66). Negation tagging raised precision slightly but lowered recall; section reordering cut performance. This finding is why ClinicalCodeAssist uses minimal preprocessing. The paper, using BioClinicalBERT, was accepted at the 8th International Conference on Computer and Communication Technologies.",
    cover: cover(4, "Abstract cover for the ClinicalBERT study"),
    gallery: [],
    repoUrl: "https://github.com/PrachiJagdale26/enhancing-clinicalbert-for-icd-coding",
    demoUrl: "",
    featured: false,
  },
];
