#!/usr/bin/env bash
# new-post.sh — scaffold a new MARKDOWN blog post.
# Usage:   ./new-post.sh "My Post Title"
# Creates: blog/posts/<slug>.md   (write your post in plain Markdown)
# Then:    paste the printed snippet into the posts[] array in data/blog.js
#
# For a complex/interactive post instead, copy blog/post-template.html to
# blog/<name>.html, build it, and use  url: "/blog/<name>.html"  in blog.js.

set -e
cd "$(dirname "$0")"

TITLE="$1"
if [ -z "$TITLE" ]; then
  echo "Usage: ./new-post.sh \"My Post Title\""
  exit 1
fi

# slug: lowercase, spaces -> -, drop anything not a-z0-9-
SLUG=$(echo "$TITLE" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g')
FILE="blog/posts/$SLUG.md"
DATE=$(date '+%B %Y')

mkdir -p blog/posts
if [ -e "$FILE" ]; then
  echo "Error: $FILE already exists."
  exit 1
fi

cat > "$FILE" <<MD
Write your post here in Markdown.

You can use **bold**, _italic_, [links](https://example.com), lists,
\`code\`, and headings:

## A section

- a list item
- another item

You can also drop raw HTML or SVG straight in for charts/embeds:

<figure style="text-align:center;margin:24px 0;">
  <!-- your <svg>, <iframe>, or custom HTML here -->
</figure>
MD

echo "Created $FILE"
echo
echo "1) Edit $FILE — write your post (Markdown, inline HTML allowed)."
echo "2) Add this entry to the posts[] array in data/blog.js:"
echo
echo "    {"
echo "      title: \"$TITLE\","
echo "      date: \"$DATE\","
echo "      url: \"/blog/post.html?p=$SLUG\","
echo "      teaser: \"One sentence describing the post.\""
echo "    },"
echo
echo "3) Publish:  git add -A && git commit -m \"Add post: $TITLE\" && git push"
