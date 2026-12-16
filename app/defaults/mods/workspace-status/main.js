import { View, div, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { spaces, agents, theme, run, window, keys, settings } from "swarmux";

export default class WorkspaceStatus extends View {
  // The palette key as actually bound, not a hardcoded one; without a
  // binding the hint stays useful ("commands") instead of lying.
  hint(t) {
    const mac = window()?.platform === "macos";
    const mod = { cmd: mac ? "⌘" : "Ctrl+", ctrl: mac ? "⌃" : "Ctrl+", shift: mac ? "⇧" : "Shift+", alt: mac ? "⌥" : "Alt+", option: mac ? "⌥" : "Alt+" };
    const b = keys().find((k) => k.section === "global" && k.action === "app.palette");
    const parts = b && b.keys.endsWith("--") ? [...b.keys.slice(0, -2).split("-"), "-"] : b?.keys.split("-");
    const key = parts && parts.map((p) => mod[p.toLowerCase()] ?? p.toUpperCase()).join("");
    return key ? `${key}  commands` : "commands";
  }

  render() {
    const t = theme();
    const space = spaces().find(s => s.active);
    const list = agents();
    const needs = list.filter(a => a.status === "blocked").length;
    const label = (icon, text) => h_flex().gap(6).items_center().flex_none().child(svg(`mods/workspace-chrome/${icon}.svg`).size(13).flex_none()).child(text);
    // The palette hint is the first thing a narrow window gives up, whole: it wraps onto
    // a second line, which the bar's height hides. Each side is one line as tall as the bar.
    const line = this.line ?? 27;
    return div().id("status").size_full().px(14).overflow_hidden().bg(t.chrome).border_t(1).border_color(t.border).text_size(11.8).text_color(t.muted)
      .on_size_change((size, cx) => { const h = Math.round(size.height / settings().zoom) - 1; if (h !== this.line) { this.line = h; cx.notify(); } })
      .child(h_flex().w_full().flex_wrap().gap_x(16)
        .child(h_flex().h(line).flex_grow(1).flex_shrink(0).gap(16).items_center()
          .child(label(space?.machine ? "server" : "monitor", space?.machine ?? "This computer"))
          .when(Boolean(space?.branch), el => el.child(h_flex().flex_none().gap(6).items_center().child(svg("mods/workspace-chrome/branch.svg").size(13).flex_none()).child(div().max_w(220).truncate().child(space.branch))))
          .child(h_flex().gap(6).items_center().flex_none().child(div().size(6).rounded(3).bg(t.dim)).child(`${list.length} ${list.length === 1 ? "agent" : "agents"}`)
            .when(needs > 0, el => el.child(div().text_color(t.blocked).child(`· ${needs} ${needs === 1 ? "needs" : "need"} you`)))))
        .child(h_flex().id("palette").h(line).flex_none().items_center().text_color(t.dim).on_click(() => run("app.palette")).child(this.hint(t))));
  }
}
