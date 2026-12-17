---
tags: [skill-matrix]
obsidianUIMode: preview
---

```skillmatrix
/* ── 📖 Story bank ── */
const STD = "Skills/Data/Stories", root = dv.container; root.classList.add("sks");
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
const arr = v => v == null || v === "" ? [] : (Array.isArray(v) ? v : (v.values ? v.values : [v])).map(String);
const st = dv.pages(`"${STD}"`).where(p => (p.tags || []).includes("story")).array();
root.insertAdjacentHTML("beforeend", `<style>.sks{--l:var(--background-modifier-border);max-width:900px}.sks h1{font-size:1.5em;border:0}.sks .card{border:1px solid var(--l);border-radius:16px;padding:14px 16px;margin-top:12px;background:var(--background-primary)}.sks .card b{display:block;margin-bottom:6px}.sks .card small{color:var(--text-muted)}.sks button{border:0;background:linear-gradient(135deg,#4da3ff,#7b8cff);color:#fff;border-radius:999px;padding:10px 18px;cursor:pointer;min-height:42px;font-weight:600;margin-right:8px}.sks button.x{background:transparent;border:1px solid var(--l);color:var(--text-normal)}</style>
<h1>📖 Story bank</h1><div><button id="n">➕ New story</button><button class="x" id="b">Back to skills</button></div>
${st.length ? st.map(p => `<div class="card"><b><a class="internal-link" data-href="${esc(p.file.path)}" href="${esc(p.file.path)}">${esc(p.title || p.file.name)}</a></b><small>${arr(p.skills).map(x => esc(x.replace(/^\[\[|\]\]$/g, "").replace(/^Skill /, ""))).join(" · ") || "no skills"}</small><div style="margin-top:6px">${esc(p.result || "")}</div></div>`).join("") : `<div class="card">No story yet. Create the first one with “New story”. Only add stories you can back up.</div>`}`);
root.querySelector("#n").onclick = () => app.workspace.openLinkText("Skills/New story", "", false);
root.querySelector("#b").onclick = () => app.workspace.openLinkText("Skills/Skills", "", false);
```
