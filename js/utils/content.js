/**
 * content.js — loads the editable site content from /content/*.json.
 * These files are what the /admin screen edits, so the site never needs code changes
 * to update text, projects, skills or experience.
 */

const cache = new Map();

/**
 * Fetch (and cache) a JSON content file.
 * @param {"site"|"experience"|"skills"|"credentials"|"projects"|"about"} name
 */
export function loadContent(name) {
  if (!cache.has(name)) {
    cache.set(
      name,
      fetch(`content/${name}.json`).then((res) => {
        if (!res.ok) throw new Error(`Could not load content/${name}.json`);
        return res.json();
      })
    );
  }
  return cache.get(name);
}
