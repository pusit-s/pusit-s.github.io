/* ===========================================================================
   projects.js — projects. SINGLE SOURCE for website + CV.
   ---------------------------------------------------------------------------
   Each entry: { role, name, date, items: [bullets], stack, links, featured }
   • items  → bullet points (shown on web + CV)
   • stack  → website only (one line under the bullets)
   • links  → website only (github / demo / writeup; "" hides a link)
   • featured: true → also shows on the home page; projects/ shows all.
   After editing, run `node build-cv.js` to regenerate the LaTeX CV.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.projects = [
  {
    featured: true,
    role: "Project Manager",
    name: "Finddy: Document Information Retrieval System",
    date: "May 2025",
    items: [
      "Led a team of 3 members to evaluate open-source large language models for PDF documentation question answering",
      "Defined performance metrics and designed test questions to systematically assess model accuracy and reliability",
      "Provided feedback and recommendations to guide model development and improvement"
    ],
    stack: "Python, Large Language Models, Retrieval-Augmented Generation",
    links: { github: "", demo: "", writeup: "" }
  },
  {
    featured: true,
    role: "Clinical Data Scientist",
    name: "Predicting Safe Discontinuation of Renal Replacement Therapy (RRT)",
    date: "June 2024",
    items: [
      "Attended MedCHIC Health Hackatron 2024: Health Data Hackathon on Kidney Diseases 36 hours to save lifes",
      "Developed a machine learning model using MIMIC-III clinical data to predict optimal timing for safely discontinuing RRT in ICU patients",
      "Worked with a cross-functional team of clinicians, data scientists, and software developers under 36-hour sprint constraints"
    ],
    stack: "Python, scikit-learn, MIMIC-III",
    links: { github: "", demo: "", writeup: "" }
  },
  {
    featured: false,
    role: "Clinical Data Scientist",
    name: "ESTIMA: AI-driven application for Blood loss estimation",
    date: "August 2022 - August 2024",
    items: [
      "Attended MedCHIC Health Hackatron 2022 and designed business model.",
      "Participated in developing machine learning model to estimate blood loss from gauze pads."
    ],
    stack: "Python, Computer Vision, Machine Learning",
    links: { github: "", demo: "", writeup: "" }
  },
  {
    featured: false,
    role: "Freelance Data Scientist",
    name: "Clinical Data Preprocessing",
    date: "August 2022 - October 2022",
    items: [
      "Lab-Disease mapping from THCC, TMT by TheFuzz and string similarity",
      "Medication-Disease mapping from THCC, TMT by pandas"
    ],
    stack: "Python, pandas, TheFuzz",
    links: { github: "", demo: "", writeup: "" }
  }
  // ↑ copy a block above (with a trailing comma) to add another project
];
