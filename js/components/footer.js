/**
 * footer.js — contact call-to-action rendered into <footer id="contact">.
 */
import { h, mount } from "../utils/dom.js";
/**
 * @param {HTMLElement} target
 * @param {Object} site - content/site.json
 */
export function renderFooter(target, site) {
  mount(
    target,
    h(
      "div",
      { class: "container" },
      h("p", { class: "eyebrow", text: "Contact" }),
      h("h2", { class: "footer__cta display" }, "Let’s ", h("span", { class: "serif-accent", text: "talk." })),
      h(
        "div",
        { class: "footer__links" },
        h("a", { class: "link-arrow", href: `mailto:${site.email}`, text: site.email }),
        h("a", { class: "link-arrow", href: site.linkedin, target: "_blank", rel: "noopener noreferrer", text: "LinkedIn ↗" })
      ),
      h(
        "div",
        { class: "footer__legal" },
        h("span", { text: `© ${new Date().getFullYear()} ${site.name}` }),
        h("span", { text: site.location })
      )
    )
  );
}
