/**
 * frontmatter.js — parse the YAML-style header of a markdown post.
 * Shared by the browser (blog page) and the Node scripts (index builder).
 *
 * Handles what the admin screen and hand-written posts produce:
 *   title: My post            title: "My post: with a colon"
 *   tags: azure, networking   tags: [azure, networking]
 *   tags:                     (block list)
 *     - azure
 *     - networking
 */

/** Remove matching surrounding quotes from a scalar value. */
function unquote(value) {
  const v = value.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1).replace(/\\"/g, '"');
  }
  return v;
}

/** Turn "a, b" or "[a, b]" into ["a", "b"]. */
function toList(value) {
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((t) => unquote(t))
    .filter(Boolean);
}

/**
 * @param {string} source - Full markdown file contents.
 * @returns {{ meta: Record<string, any>, body: string }}
 */
export function parseFrontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: source };

  const meta = {};
  const lines = match[1].split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const idx = lines[i].indexOf(":");
    if (idx === -1) continue;
    const key = lines[i].slice(0, idx).trim();
    const value = lines[i].slice(idx + 1).trim();

    if (key === "tags") {
      if (value) {
        meta.tags = toList(value);
      } else {
        // Block list: following "- item" lines
        meta.tags = [];
        while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) {
          meta.tags.push(unquote(lines[++i].replace(/^\s*-\s+/, "")));
        }
      }
    } else {
      meta[key] = unquote(value);
    }
  }

  // Normalise dates like 2026-12-11T00:00:00.000Z to 2026-12-11
  if (meta.date) meta.date = String(meta.date).slice(0, 10);

  return { meta, body: match[2] };
}
