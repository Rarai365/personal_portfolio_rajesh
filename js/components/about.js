/**
 * about.js — building blocks for the About page (hobbies, links, vlogs, thoughts).
 */
import { h } from "../utils/dom.js";
import { sectionHead } from "./sections.js";

/** Extract the video id from common YouTube URL formats, or null. */
function youtubeId(url = "") {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  return match ? match[1] : null;
}

/** Only http(s) links are rendered, so a typo can't create an unsafe link. */
function safeUrl(url) {
  return /^https?:\/\//i.test(url ?? "") ? url : null;
}

/** Hobby card; shows a link only when one has been added. */
function hobbyCard(hobby) {
  const url = safeUrl(hobby.link);
  return h(
    "article",
    { class: "card reveal" },
    h("div", { class: "card__meta" }, h("span", { text: "Hobby" })),
    h("h3", { class: "card__title", text: hobby.title }),
    h("p", { class: "card__text", text: hobby.description }),
    url &&
      h(
        "div",
        { class: "card__foot" },
        h("a", { class: "link-arrow", href: url, target: "_blank", rel: "noopener noreferrer", text: `${hobby.link_label || "Open link"} ↗` })
      )
  );
}

export function hobbies(items = []) {
  return h(
    "section",
    { class: "section" },
    h("div", { class: "container" }, sectionHead("Hobbies", "What I", "love.", null), h("div", { class: "card-grid" }, items.map(hobbyCard)))
  );
}

/** Big link buttons to other sites (photography, YouTube, …). */
export function elsewhere(title, links = []) {
  const valid = links.filter((l) => safeUrl(l.url));
  if (!valid.length) return null;

  return h(
    "section",
    { class: "section" },
    h(
      "div",
      { class: "container" },
      sectionHead("Links", title, "", null),
      h(
        "div",
        { class: "link-list" },
        valid.map((l) =>
          h(
            "a",
            { class: "link-row reveal", href: l.url, target: "_blank", rel: "noopener noreferrer" },
            h("span", { class: "link-row__label", text: l.label }),
            h("span", { class: "link-row__desc", text: l.description ?? "" }),
            h("span", { class: "link-row__arrow", "aria-hidden": "true", text: "↗" })
          )
        )
      )
    )
  );
}

/** A single vlog: YouTube thumbnail when possible, otherwise a plain card. */
function vlogCard(vlog) {
  const url = safeUrl(vlog.url);
  const id = youtubeId(vlog.url);
  const body = [
    id && h("img", { class: "vlog__thumb", src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", loading: "lazy" }),
    h("div", { class: "card__meta" }, h("span", { text: vlog.place || "Vlog" })),
    h("h3", { class: "card__title", text: vlog.title }),
    vlog.note && h("p", { class: "card__text", text: vlog.note }),
  ];
  return url
    ? h("a", { class: "card vlog reveal", href: url, target: "_blank", rel: "noopener noreferrer" }, body)
    : h("article", { class: "card vlog reveal" }, body);
}

export function vlogs(title, items = []) {
  return h(
    "section",
    { class: "section" },
    h(
      "div",
      { class: "container" },
      sectionHead("Travel", title, "", null),
      items.length ? h("div", { class: "card-grid" }, items.map(vlogCard)) : h("p", { class: "notice", text: "Vlogs are coming soon. Check back after my next trip." })
    )
  );
}

export function thoughts(title, items = []) {
  return h(
    "section",
    { class: "section" },
    h(
      "div",
      { class: "container" },
      sectionHead("Perspective", title, "", null),
      h("div", { class: "thoughts" }, items.map((t) => h("article", { class: "thought reveal" }, h("h3", { class: "thought__title", text: t.title }), h("p", { class: "thought__text", text: t.text }))))
    )
  );
}
