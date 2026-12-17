/* Skill Matrix 1.0.0 - runs the ```skillmatrix code blocks of the pages under "Skills".
   Self-contained: ships a tiny query interface (dv.pages, dv.container), Dataview is not needed. */
const { Plugin, MarkdownRenderChild } = require("obsidian");
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

function normTags(fm) {
  let t = [];
  for (const k of ["tags", "tag"]) {
    const v = fm && fm[k];
    if (Array.isArray(v)) t = t.concat(v.map(String));
    else if (typeof v === "string") t = t.concat(v.split(/[\s,]+/));
  }
  return t.map(x => x.replace(/^#/, "").trim()).filter(Boolean);
}

class Rows extends Array {
  where(fn) { return Rows.from(this.filter(fn)); }
  array() { return Array.from(this); }
}

function makeDv(app, container) {
  return {
    container,
    pages(source) {
      const folder = String(source || "").trim().replace(/^"|"$/g, "").replace(/\/+$/, "");
      const out = new Rows();
      for (const f of app.vault.getMarkdownFiles()) {
        if (folder && !f.path.startsWith(folder + "/")) continue;
        const fm = (app.metadataCache.getFileCache(f) || {}).frontmatter || {};
        const p = {};
        for (const k of Object.keys(fm)) if (k !== "position") p[k] = fm[k];
        p.tags = normTags(fm);
        p.file = { name: f.basename, path: f.path, folder: f.parent ? f.parent.path : "" };
        out.push(p);
      }
      return out;
    }
  };
}

module.exports = class SkillMatrix extends Plugin {
  async onload() {
    this.registerMarkdownCodeBlockProcessor("skillmatrix", (src, el, ctx) => {
      const app = this.app;
      const run = async () => {
        el.empty();
        const host = el.createDiv();
        try { await new AsyncFunction("dv", "app", src)(makeDv(app, host), app); }
        catch (e) { host.createEl("pre", { text: "Skill Matrix: error in this page - " + e.message }); console.error(e); }
      };
      const child = new MarkdownRenderChild(el);
      let timer = null;
      const later = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const a = document.activeElement;
          if (a && el.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
          run();
        }, 900);
      };
      child.registerEvent(app.metadataCache.on("changed", later));
      child.registerEvent(app.vault.on("create", later));
      child.registerEvent(app.vault.on("delete", later));
      child.registerEvent(app.vault.on("rename", later));
      child.onunload = () => clearTimeout(timer);
      ctx.addChild(child);
      return run();
    });
  }
};
