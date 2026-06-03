/* ===========================================================================
   skills.js — skills. SINGLE SOURCE for website + CV.
   ---------------------------------------------------------------------------
   Each group: { group: "Category", items: ["item", "item", ...] }
   • Website shows items as tags. CV joins them with ", " on one line.
   After editing, run `node build-cv.js` to regenerate the LaTeX CV.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.skills = [
  {
    group: "English",
    items: ["IELTS Academic: 6.5 (Listening 7.5, Reading 6, Writing 6, Speaking 6)"]
  },
  {
    group: "Programming",
    items: ["Advance Python", "Basic Javascript", "Basic Typescript", "Basic Command Line Script"]
  },
  {
    group: "Data Engineering",
    items: ["Intermediate Apache Spark", "Intermediate Apache Airflow"]
  },
  {
    group: "Miscellaneous",
    items: ["Project Management", "UX design", "STATA", "LaTeX (Overleaf/R Markdown)", "Microsoft Office", "Git"]
  },
  {
    group: "Soft Skills",
    items: ["Teamwork", "Problem-solving", "Communication"]
  }
  // ↑ copy a block above (with a trailing comma) to add another group
];
