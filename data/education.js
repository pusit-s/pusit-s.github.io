/* ===========================================================================
   education.js — education. SINGLE SOURCE for website + CV.
   ---------------------------------------------------------------------------
   Each entry: { degree, institution, location, date, items: [bullets] }
   A bullet is either a plain string, or { label, text } to bold the label.
   Order = top-to-bottom (most recent first). After editing, run
   `node build-cv.js` to regenerate the LaTeX CV.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.education = [
  {
    degree: "Master of Science Program in Data Science",
    institution: "Data Science Consortium, Chiang Mai University",
    location: "Chiang Mai, Thailand",
    date: "June 2023 - May 2025",
    items: [
      { label: "Courses:", text: "Basic Python, Statistics, Database management, Optimization, Machine Learning, Neural Network, Backend Web Development" }
    ]
  },
  {
    degree: "Diploma in Clinical Statistics",
    institution: "Faculty of Medicine, Chiang Mai University",
    location: "Chiang Mai, Thailand",
    date: "February 2023 - May 2023",
    items: [
      { label: "Courses:", text: "Statistical analysis, Regression models, Study size, and Missing data dealing for Clinical research" }
    ]
  },
  {
    degree: "Diploma in Clinical Epidemiology",
    institution: "Faculty of Medicine, Chiang Mai University",
    location: "Chiang Mai, Thailand",
    date: "August 2022 - December 2022",
    items: [
      { label: "Courses:", text: "Methodological design and Ethical principles for Clinical research, Clinical economics" }
    ]
  },
  {
    degree: "Doctor of Medicine",
    institution: "Chiang Mai University",
    location: "Chiang Mai, Thailand",
    date: "August 2016 - April 2022",
    items: [
      "Head of Health and Happiness Club in 2020, with the primary goal of promoting better mental health among medical students",
      "Head of Cheer Club in 2018, Organizing activities for new medical students"
    ]
  }
  // ↑ copy a block above (with a trailing comma) to add another degree
];
