/* ===========================================================================
   profile.js — personal info + summary. SINGLE SOURCE for the website header,
   the Contact section, and the CV (PDF) header + Personal Profile.
   ---------------------------------------------------------------------------
   Edit here once → run `node build-cv.js` to update the LaTeX CV, and the
   website reads the same values automatically.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.profile = {
  firstName: "Pusit",
  lastName: "Seephueng",
  position: "Clinical Data Scientist · General Practitioner",
  address: "110 Intrawarorot Rd., Su Thep, Chiang Mai District, Chiang Mai 50200",
  location: "Chiang Mai, Thailand",
  mobile: "+(66)82-6991257",
  email: "pusit.see@cmu.ac.th",
  linkedin: "Pusit Seephueng",                                   // CV display label
  linkedinUrl: "https://www.linkedin.com/in/pusit-seephueng",    // website link
  scholarUrl: "https://scholar.google.com/citations?user=lwkwHZYAAAAJ",
  githubUrl: "https://github.com/pusit-s",
  summary:
    "A clinical data scientist who is interested in machine learning " +
    "application in healthcare context with a main goal of facilitating " +
    "doctors' work and improving patients' health through technological " +
    "advancements."
};
