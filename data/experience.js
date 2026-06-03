/* ===========================================================================
   experience.js — work experience. SINGLE SOURCE for website + CV.
   ---------------------------------------------------------------------------
   Each entry: { jobTitle, org, location, date, items: [bullets] }
   Order = top-to-bottom (most recent first). After editing, run
   `node build-cv.js` to regenerate the LaTeX CV.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.experience = [
  {
    jobTitle: "Clinical Data Scientist",
    org: "Global Health Research Center, Faculty of Medicine, Chiang Mai University",
    location: "Chiang Mai, Thailand",
    date: "June 2022 - Current",
    items: [
      "Designed and implemented ETL pipelines to preprocess 43 datasets from the Ministry of Public Health for integration into the NCD dashboard for primary care units in Northern Thailand",
      "Collaborated closely with doctors and developers to ensure technical feasibility and problem-solving alignment with real-world clinical workflows",
      "Contributed to user interface and user experience design to enhance dashboard usability for frontline healthcare providers",
      "Queried and analyzed structured health data from the 43-file dataset to support research projects on pregnancy with COVID-19, multimorbidity, and simplified hypertension treatment protocols",
      "Coordinate with teams to develop a reinforcement learning model for hypertension drugs prescription by using Lampang Hospital dataset"
    ]
  }
  // ↑ copy a block above (with a trailing comma) to add another role
];
