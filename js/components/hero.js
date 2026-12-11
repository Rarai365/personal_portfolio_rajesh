/**
 * hero.js — big headline, cartoon illustration and quick facts.
 */
import { h } from "../utils/dom.js";
/**
 * @param {Object} site - content/site.json
 */
export function hero(site) {
  const [firstName, ...rest] = site.name.split(" ");
  const lastName = rest.join(" ");

  return h(
    "section",
    { class: "hero" },
    h(
      "div",
      { class: "container" },
      h("span", { class: "pill", text: site.status }),

      h(
        "div",
        { class: "hero__headline-wrap" },
        // Name is split over two lines: first word / the rest
        h("h1", { class: "hero__title display" }, firstName, h("br"), lastName),
        // The job title the user asked for: "Tech Enthusiast"
        h("span", { class: "hero__role serif-accent", text: `${site.title}.` }),
        h(
          "div",
          { class: "hero__art", "aria-hidden": "true" },
          h("img", { src: "assets/images/tech-guy.svg", alt: "", width: "450", height: "450" })
        )
      ),

      h(
        "div",
        { class: "hero__meta" },
        h(
          "dl",
          { class: "hero__facts" },
          (site.facts ?? []).map((f) => h("div", { class: "hero__fact" }, h("dt", { text: f.label }), h("dd", { text: f.value })))
        ),
        h(
          "div",
          { class: "hero__intro" },
          h("p", { text: site.intro }),
          h(
            "div",
            { class: "hero__actions" },
            h("a", { class: "btn", href: "#/projects", text: "See projects" }),
            h("a", { class: "link-arrow", href: "#/blog", text: "Read the blog →" })
          )
        )
      )
    )
  );
}
