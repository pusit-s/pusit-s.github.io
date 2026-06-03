/* ===========================================================================
   blog.js — your blog posts. EDIT THIS FILE.
   ---------------------------------------------------------------------------
   Each post is { title, date, url, teaser }.

   TWO WAYS TO WRITE A POST — both can be mixed freely:

   1) Markdown (easy, no HTML):
        • create  blog/posts/<slug>.md   (just write your post; inline HTML/SVG
          is allowed for charts/embeds)
        • set     url: "/blog/post.html?p=<slug>"
        • tip: run  ./new-post.sh "My Title"  to scaffold both steps.

   2) Custom HTML (for complex/interactive pages):
        • copy    blog/post-template.html → blog/<name>.html  and build it
        • set     url: "/blog/<name>.html"

   NOTE: use root-relative URLs ("/blog/...") so links work from both the home
   page and the /blog/ page. An empty list shows a "no posts yet" message.
   =========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.blog = {
  posts: [
    {
      title: "Hello, and welcome",
      date: "June 2026",
      url: "/blog/post.html?p=greeting",
      teaser: "A short hello and welcome to my blog."
    }
  ]
};
