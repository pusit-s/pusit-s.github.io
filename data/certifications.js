/* ===========================================================================
   certifications.js — certifications. SINGLE SOURCE for website + CV.
   ---------------------------------------------------------------------------
   Each entry: { name, org, date, items: [bullets] }
   • Website shows the names as tags in the Skills section.
   • CV renders a full Certifications section with the bullet details.
   After editing, run `node build-cv.js` to regenerate the LaTeX CV.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.certifications = [
  {
    name: "Google UX Design: Specialization",
    org: "Google Career Certificates",
    date: "May 2025",
    items: [
      "User Research and Personas, Wireframing and Prototyping, Visual Design and Accessibility, Usability Testing"
    ]
  },
  {
    name: "Google Project Management: Specialization",
    org: "Google Career Certificates",
    date: "May 2024",
    items: [
      "Project Planning and Scheduling, Agile and Scrum Methodologies, Risk Management, Stakeholder Communication"
    ]
  },
  {
    name: "Machine Learning Specialization",
    org: "DeepLearning.AI",
    date: "May 2023",
    items: [
      "Supervised and Unsupervised Learning, Neural Networks and Deep Learning, Model Evaluation and Optimization"
    ]
  }
  // ↑ copy a block above (with a trailing comma) to add another certification
];
