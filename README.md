# Personal Portfolio — Pusit Seephueng

A minimal, clean personal website for an ML researcher. Pure **HTML + CSS +
vanilla JS** — no frameworks, no build step. Dark/light mode, mobile responsive,
smooth-scroll navigation. Inspired by [karpathy.ai](https://karpathy.ai).

## Structure

```
pusit-seephueng.github.io/
├── index.html              # main page (all sections)
├── README.md
├── .nojekyll               # tells GitHub Pages to serve files as-is
├── data/                   # ← SINGLE SOURCE OF TRUTH (website + CV)
│   ├── profile.js          #   name, contact, summary
│   ├── experience.js       #   work experience
│   ├── leadership.js       #   leadership & volunteer
│   ├── education.js        #   education
│   ├── papers.js           #   publications (full bib fields)
│   ├── projects.js         #   projects
│   ├── skills.js           #   skills (grouped)
│   ├── certifications.js   #   certifications
│   └── blog.js             #   blog post list (title/date/url/teaser)
├── build-cv.js             # regenerates the LaTeX CV from data/ (node build-cv.js)
├── new-post.sh             # scaffold a new Markdown post (./new-post.sh "Title")
├── assets/
│   ├── css/style.css       # all styles + theme variables
│   ├── img/                # put profile photo here → photo.jpg
│   └── js/                 # shared scripts (don't usually need to touch)
│       ├── render.js       #   turns data/ into HTML on the page
│       ├── markdown.js     #   tiny Markdown → HTML renderer
│       ├── theme.js        #   dark/light toggle + footer year
│       └── ui.js           #   back-to-top button
├── papers/                 # standalone publications page
├── projects/               # standalone projects page
├── contact/                # standalone contact page
├── blog/                   # index.html (list) · post.html (Markdown reader)
│   ├── posts/              #   your Markdown posts → <slug>.md
│   └── post-template.html  #   copy for a custom HTML post
└── resume/                 # LaTeX CV project (Russell template)
    ├── main.tex            #   inputs cv/personal.tex + cv/*.tex
    └── cv/                 #   *.tex + references.bib are AUTO-GENERATED
```

## One source of truth: website + PDF CV

The website **and** the LaTeX CV (`resume/`) are both built from the files in
`data/`. Edit your content there once, then:

```bash
node build-cv.js          # regenerate resume/cv/*.tex + references.bib from data/
cd resume && latexmk -xelatex main.tex   # build the PDF (or upload to Overleaf)
```

The website needs no build step — it reads `data/` directly in the browser.
So the flow is:

1. Edit a file in `data/` (e.g. add a paper to `data/papers.js`).
2. Refresh the website to see it.
3. Run `node build-cv.js` and recompile `resume/main.tex` to update the PDF.

The generated files in `resume/cv/` (`summary.tex`, `experience.tex`,
`education.tex`, `projects.tex`, `publications.tex`, `certifications.tex`,
`leadershipVolunteer.tex`, `skills.tex`, `personal.tex`, `references.bib`) are
overwritten on every build — **don't edit them by hand**; edit `data/` instead.

> Building the PDF needs a complete TeX distribution (the Russell template uses
> `sourcesanspro`, `tcolorbox`, `biber`, etc.). The easiest path is
> [Overleaf](https://www.overleaf.com): upload the `resume/` folder and compile
> with XeLaTeX.

## Run locally

```bash
cd pusit-seephueng.github.io
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Customize

**Almost all content lives in the `data/` folder — one file per section.** Edit
those JS files; the pages re-render automatically. Static text (hero name,
tagline, About paragraphs, contact details) is still plain HTML in `index.html`.
Placeholders are wrapped in `[square brackets]`.

- **Experience / Education / Skills:** edit `data/experience.js`,
  `data/education.js`, or `data/skills.js`. Copy a `{ ... }` block to add an
  entry or group.
- **Add a paper/project:** edit `data/papers.js` / `data/projects.js`. Copy one
  `{ ... }` block and fill in the fields. Items with `featured: true` also show
  on the home page; the `papers/` and `projects/` pages always show everything.
  Leaving a link `""` hides it.
- **Write a blog post (Markdown — the easy way):** run `./new-post.sh "My Title"`
  to create `blog/posts/<slug>.md`, then write your post in plain Markdown
  (inline HTML/SVG is allowed for charts/embeds). Add the printed entry to the
  `posts[]` array in `data/blog.js` with `url: "/blog/post.html?p=<slug>"`.
  The shared `blog/post.html` reader renders it inside the site layout.
- **Write a custom HTML post (for complex/interactive pages):** copy
  `blog/post-template.html` → `blog/<name>.html`, build it however you like, and
  use `url: "/blog/<name>.html"` in `data/blog.js`. Drop visualizations into the
  `<!-- VISUALIZATION EMBED ZONE -->` slots. Both post styles can be mixed freely.
- **Theme colors:** edit the CSS variables at the top of `assets/css/style.css`
  (`:root` for light, `[data-theme="dark"]` for dark).

## Deploy to GitHub Pages

This is a **user site**, so the repo must be named `<username>.github.io`.
See the deploy commands at the bottom of this file or ask for them again.

## License

Personal use. Replace this section with your preferred license if publishing.
