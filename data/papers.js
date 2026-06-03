/* ===========================================================================
   papers.js — publications. SINGLE SOURCE for website + CV.
   ---------------------------------------------------------------------------
   Each entry carries full bibliographic fields so `node build-cv.js` can
   regenerate cv/references.bib for the LaTeX CV, while the website renders
   the same data as cards.
     • authors: array of { first, last, me? }  (me:true bolds you)
     • bibkey, journal, year, month, volume, number, pages, doi, url
     • featured: true → also shows on the home page; papers/ shows all.
     • abstract: shown on the papers/ page (optional).
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.papers = [
  {
    featured: true,
    bibkey: "pusit2025",
    title: "Hallucination Detection for Large Language Model in Medical Context",
    authors: [
      { first: "Pusit", last: "Seephueng", me: true },
      { first: "Prompong", last: "Sugunnasil" }
    ],
    journal: "Data Science and Engineering (DSE) Record",
    volume: "6",
    number: "1",
    month: "3",
    year: "2025",
    pages: "",
    doi: "",
    url: "https://datascience.cmu.ac.th/storage/articles/71.pdf",
    abstract:
      "Investigates approaches to detect hallucinated outputs from large " +
      "language models when applied to medical question answering, aiming to " +
      "make clinical LLM applications safer and more trustworthy."
  },
  {
    featured: true,
    bibkey: "wongyikul_methodological_2025",
    title: "Methodological and applicability pitfalls of clinical prediction " +
           "models for asthma diagnosis: a systematic review and critical " +
           "appraisal of evidence",
    authors: [
      { first: "Pakpoom", last: "Wongyikul" },
      { first: "Phichayut", last: "Phinyo" },
      { first: "Pusit", last: "Seephueng", me: true },
      { first: "Krittai", last: "Tanasombatkul" },
      { first: "Theerasuk", last: "Kawamatawong" },
      { first: "Chamard", last: "Wongsa" },
      { first: "Torpong", last: "Thongngarm" }
    ],
    journal: "BMC Medical Research Methodology",
    volume: "25",
    number: "1",
    month: "10",
    year: "2025",
    pages: "232",
    doi: "10.1186/s12874-025-02680-5",
    url: "https://doi.org/10.1186/s12874-025-02680-5",
    abstract:
      "A systematic review critically appraising clinical prediction models " +
      "for asthma diagnosis, highlighting common methodological and " +
      "applicability pitfalls and their implications for clinical use."
  },
  {
    featured: true,
    bibkey: "Wongyikul2021-ys",
    title: "High Alert Drugs Screening Using Gradient Boosting Classifier",
    authors: [
      { first: "Pakpoom", last: "Wongyikul" },
      { first: "Nuttamon", last: "Thongyot" },
      { first: "Pannika", last: "Tantrakoolcharoen" },
      { first: "Pusit", last: "Seephueng", me: true },
      { first: "Piyapong", last: "Khumrin" }
    ],
    journal: "Scientific Reports",
    volume: "11",
    number: "1",
    month: "10",
    year: "2021",
    pages: "20132",
    doi: "10.1038/s41598-021-99505-4",
    url: "",
    abstract:
      "Develops a gradient boosting classifier to screen high-alert " +
      "medications, supporting safer prescribing and medication management in " +
      "clinical settings."
  }
  // ↑ copy a block above (with a trailing comma) to add another paper
];
