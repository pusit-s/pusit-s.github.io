/* ===========================================================================
   render.js — turns the data files in /data into HTML. Don't edit this file;
   edit the files in the data/ folder instead.

   Fills any element carrying data-render:
     <div class="timeline" data-render="experience|education|leadership"></div>
     <div data-render="skills"></div>
     <div data-render="papers"   data-mode="featured|all"></div>
     <div data-render="projects" data-mode="featured|all"></div>
     <div data-render="blog-posts"></div>
   And binds personal info into any element with data-field (name, position,
   summary, location, address, email, phone, linkedin).
   Data comes from window.PORTFOLIO.
   =========================================================================== */
(function () {
  "use strict";

  var D = window.PORTFOLIO || {};

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function empty(el) {
    el.innerHTML = '<p style="color:var(--text-faint)">Nothing here yet.</p>';
  }

  var MONTHS = { "1": "Jan.", "2": "Feb.", "3": "Mar.", "4": "Apr.", "5": "May",
    "6": "Jun.", "7": "Jul.", "8": "Aug.", "9": "Sep.", "10": "Oct.",
    "11": "Nov.", "12": "Dec." };

  // bullets: array of strings or { label, text } → <ul>
  function itemsHtml(items) {
    if (!items || !items.length) return "";
    var lis = items.map(function (it) {
      if (it && typeof it === "object")
        return "<li><strong>" + esc(it.label) + "</strong> " + esc(it.text) + "</li>";
      return "<li>" + esc(it) + "</li>";
    }).join("");
    return "<ul>" + lis + "</ul>";
  }

  function linksHtml(pairs) {
    var html = pairs.filter(function (p) { return p[1]; }).map(function (p) {
      return '<a href="' + esc(p[1]) + '" target="_blank" rel="noopener">' +
        p[0] + " ↗</a>";
    }).join("");
    return html ? '<div class="card-links">' + html + "</div>" : "";
  }

  function filterMode(arr, el) {
    var items = (arr || []).slice();
    if ((el.getAttribute("data-mode") || "all") === "featured")
      items = items.filter(function (x) { return x.featured; });
    return items;
  }

  // Timeline renderer factory (experience / education / leadership).
  // role = job title or degree; org = organisation or institution.
  function timeline(key, roleField, orgField) {
    return function (el) {
      var items = D[key] || [];
      if (!items.length) return empty(el);
      el.innerHTML = items.map(function (e) {
        var date = e.date || "";
        if (e.location) date += (date ? " · " : "") + e.location;
        return '<div class="tl-item">' +
          '<div class="role">' + esc(e[roleField]) + "</div>" +
          '<div class="org">' + esc(e[orgField]) + "</div>" +
          '<div class="date">' + esc(date) + "</div>" +
          itemsHtml(e.items) + "</div>";
      }).join("");
    };
  }

  function venue(p) {
    var v = p.journal || "";
    if (p.volume) v += ", " + p.volume + (p.number ? "." + p.number : "");
    if (p.pages) v += " (p. " + p.pages + ")";
    if (p.month && MONTHS[p.month]) v += ", " + MONTHS[p.month] + " " + p.year;
    else if (p.year) v += ", " + p.year;
    return v;
  }
  function authorsHtml(authors) {
    if (!authors) return "";
    return authors.map(function (a) {
      var n = esc(a.first + " " + a.last);
      return a.me ? "<strong>" + n + "</strong>" : n;
    }).join(", ");
  }

  var R = {
    experience: timeline("experience", "jobTitle", "org"),
    education: timeline("education", "degree", "institution"),
    leadership: timeline("leadership", "jobTitle", "org"),

    papers: function (el) {
      var items = filterMode(D.papers, el);
      if (!items.length) return empty(el);
      var full = (el.getAttribute("data-mode") || "all") === "all";
      el.innerHTML = items.map(function (p) {
        var meta = '<div class="meta">' + authorsHtml(p.authors) + "</div>";
        var abs = (full && p.abstract) ? "<p>" + esc(p.abstract) + "</p>" : "";
        var src = p.doi ? "https://doi.org/" + p.doi : (p.url || "");
        // Whole card links to the source; title is a real link for accessibility.
        var title = src
          ? '<h3><a href="' + esc(src) + '" target="_blank" rel="noopener">' + esc(p.title) + "</a></h3>"
          : "<h3>" + esc(p.title) + "</h3>";
        var cls = src ? "card card-link" : "card";
        var dataHref = src ? ' data-href="' + esc(src) + '"' : "";
        return '<article class="' + cls + '"' + dataHref + ">" + title +
          meta + '<span class="venue">' + esc(venue(p)) + "</span>" + abs +
          linksHtml([["Code", p.code], ["PDF", p.pdf]]) +
          "</article>";
      }).join("");
    },

    projects: function (el) {
      var items = filterMode(D.projects, el);
      if (!items.length) return empty(el);
      el.innerHTML = items.map(function (p) {
        var meta = [p.role, p.date].filter(Boolean).join(" · ");
        var stack = p.stack
          ? '<p class="stack"><strong>Stack:</strong> ' + esc(p.stack) + "</p>" : "";
        var l = p.links || {};
        return '<article class="card"><h3>' + esc(p.name) + "</h3>" +
          '<span class="meta">' + esc(meta) + "</span>" +
          itemsHtml(p.items) + stack +
          linksHtml([["GitHub", l.github], ["Demo", l.demo], ["Writeup", l.writeup]]) +
          "</article>";
      }).join("");
    },

    skills: function (el) {
      var groups = (D.skills || []).slice();
      // Append certifications as a tag group (names only) for the website.
      if (D.certifications && D.certifications.length) {
        groups.push({
          group: "Certifications",
          items: D.certifications.map(function (c) { return c.name; })
        });
      }
      if (!groups.length) return empty(el);
      el.innerHTML = groups.map(function (g) {
        var tags = (g.items || []).map(function (t) {
          return '<span class="tag">' + esc(t) + "</span>";
        }).join("");
        return '<div class="skill-group"><h3>' + esc(g.group) + "</h3>" +
          '<div class="tags">' + tags + "</div></div>";
      }).join("");
    },

    "blog-posts": function (el) {
      var posts = (D.blog && D.blog.posts) || [];
      if (!posts.length) {
        el.innerHTML = '<p style="color:var(--text-faint)">No blog posts yet — check back soon.</p>';
        return;
      }
      el.innerHTML = posts.map(function (p) {
        return '<article class="card"><h3><a href="' + esc(p.url) + '">' +
          esc(p.title) + "</a></h3>" +
          '<span class="meta">' + esc(p.date) + "</span>" +
          "<p>" + esc(p.teaser) + "</p></article>";
      }).join("");
    }
  };

  // ---- profile binding (data-field) -------------------------------------
  function bindProfile() {
    var p = D.profile;
    if (!p) return;
    var nodes = document.querySelectorAll("[data-field]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], f = el.getAttribute("data-field"), keep = el.hasAttribute("data-keep-text");
      var text = null, href = null;
      if (f === "name") text = p.firstName + " " + p.lastName;
      else if (f === "position") text = p.position;
      else if (f === "summary") text = p.summary;
      else if (f === "location") text = p.location;
      else if (f === "address") text = p.address;
      else if (f === "email") { text = p.email; href = "mailto:" + p.email; }
      else if (f === "phone") { text = p.mobile; href = "tel:" + p.mobile.replace(/[^+\d]/g, ""); }
      else if (f === "linkedin") { text = p.linkedin; href = p.linkedinUrl; }
      else if (f === "scholar") { text = "Google Scholar"; href = p.scholarUrl; }
      else if (f === "github") { text = (p.githubUrl || "").replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, ""); href = p.githubUrl; }
      if (href && el.tagName === "A") el.setAttribute("href", href);
      if (text != null && !keep) el.textContent = text;
    }
  }

  function init() {
    var nodes = document.querySelectorAll("[data-render]");
    for (var i = 0; i < nodes.length; i++) {
      var fn = R[nodes[i].getAttribute("data-render")];
      if (fn) fn(nodes[i]);
    }
    bindProfile();
    enableCardLinks();
  }

  // Make any element with data-href clickable (but let inner <a> links work).
  function enableCardLinks() {
    document.addEventListener("click", function (e) {
      var card = e.target.closest && e.target.closest("[data-href]");
      if (!card) return;
      if (e.target.closest("a")) return; // a real link was clicked
      window.open(card.getAttribute("data-href"), "_blank", "noopener");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
