/**
 * about.js — "About me" page: personal story, hobbies, links, vlogs and thoughts.
 * All text comes from content/about.json (editable in /admin).
 */
import { h } from "../utils/dom.js";
import { loadContent } from "../utils/content.js";
import { hobbies, elsewhere, vlogs, thoughts } from "../components/about.js";

export async function aboutPage() {
  const data = await loadContent("about");

  const view = h(
    "div",
    {},
    h(
      "div",
      { class: "container" },
      h(
        "header",
        { class: "page-head" },
        h("p", { class: "eyebrow", text: "About me" }),
        h("h1", { class: "page-head__title display" }, "Me", h("span", { class: "serif-accent", text: "." })),
        h("p", { class: "about__lead", style: "margin-top:24px;max-width:720px", text: data.lead }),
        h("p", { class: "page-head__lead", text: data.intro })
      )
    ),
    hobbies(data.hobbies),
    elsewhere(data.links_title || "Find me elsewhere", data.links),
    vlogs(data.vlogs_title || "Latest vlogs", data.vlogs),
    thoughts(data.thoughts_title || "How I think about life", data.thoughts),
    h("div", { style: "height:40px" })
  );

  return { title: "About me — Rajesh Rai", view };
}
