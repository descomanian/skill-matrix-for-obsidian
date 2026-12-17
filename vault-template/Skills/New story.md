---
tags: [skill-matrix]
obsidianUIMode: preview
---

```skillmatrix
/* ── ➕ New story (STAR, input page) ── */
const SKD = "Skills/Data/Skills", STD = "Skills/Data/Stories", root = dv.container; root.classList.add("skf");
const skills = dv.pages(`"${SKD}"`).where(p => (p.tags || []).includes("skill")).array().sort((a, b) => String(a.name).localeCompare(String(b.name)));
const q = s => JSON.stringify(String(s)), sel = new Set();
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
root.insertAdjacentHTML("beforeend", `<style>
.skf{--l:var(--background-modifier-border);max-width:760px}.skf h1{font-size:1.5em;border:0;margin:2px 0}.skf p.s{color:var(--text-muted);margin:0 0 14px}
.skf .f{border:1px solid var(--l);border-radius:16px;padding:16px;background:var(--background-primary);display:grid;gap:12px}
.skf label{display:flex;flex-direction:column;gap:4px;font-size:.72em;text-transform:uppercase;letter-spacing:.09em;color:var(--text-faint);font-weight:650}
.skf input,.skf textarea{font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--l);background:var(--background-secondary);color:var(--text-normal);font-family:inherit;min-height:44px;text-transform:none;letter-spacing:0;font-weight:400}.skf textarea{min-height:84px;resize:vertical}
.skf .chips{display:flex;flex-wrap:wrap;gap:6px}.skf .c{border:1px solid var(--l);border-radius:999px;padding:6px 12px;font-size:.85em;cursor:pointer;color:var(--text-muted);background:transparent;min-height:34px}.skf .c.on{background:color-mix(in srgb,#4da3ff 22%,transparent);border-color:#4da3ff;color:var(--text-normal)}
.skf .b{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.skf button.x{border:1px solid var(--l);background:transparent;color:var(--text-normal);border-radius:999px;padding:11px 20px;cursor:pointer;min-height:44px}.skf button.p{border:0;background:linear-gradient(135deg,#4da3ff,#7b8cff);color:#fff;font-weight:600}</style>
<h1>➕ New story</h1><p class="s">A story you can back up in interviews (situation, task, action, result). Facts only.</p>
<div class="f"><label>Title<input id="t" placeholder="e.g. Production monitoring in VBA"></label>
<label>Skills (click to select)</label><div class="chips" id="ch">${skills.map(p => `<button class="c" data-p="${esc(p.file.name)}">${esc(p.name)}</button>`).join("")}</div>
<label>Situation<textarea id="a"></textarea></label><label>Task<textarea id="b"></textarea></label><label>Action<textarea id="c"></textarea></label><label>Result<textarea id="d"></textarea></label>
<div class="b"><button class="x p" id="go">Create story</button><button class="x" id="back">Back to skills</button><span id="m"></span></div></div>`);
const $ = id => root.querySelector("#" + id), v = id => $(id).value.trim(); let busy = false;
root.querySelectorAll(".c").forEach(b => b.onclick = () => { const k = b.dataset.p; sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle("on"); });
$("back").onclick = () => app.workspace.openLinkText("Skills/Skills", "", false);
$("go").onclick = async () => {
  if (busy) return; const t = v("t"); if (!t) { $("m").textContent = "Title is missing."; return; }
  const fn = ("Story " + t).replace(/[\\/:*?"<>|\[\]#^]/g, "").replace(/\s+/g, " ").trim().slice(0, 100), path = `${STD}/${fn}.md`;
  if (app.vault.getAbstractFileByPath(path)) { $("m").textContent = "This title already exists."; return; }
  const body = ["---", "tags: [story]", `title: ${q(t)}`, "skills:", ...[...sel].map(x => `  - ${q("[[" + x + "]]")}`), `situation: ${q(v("a"))}`, `task: ${q(v("b"))}`, `action: ${q(v("c"))}`, `result: ${q(v("d"))}`, "---", "", `# ${t}`, "", "## Situation", v("a"), "", "## Task", v("b"), "", "## Action", v("c"), "", "## Result", v("d"), ""].join("\n");
  busy = true; $("go").disabled = true;
  try { const f = await app.vault.create(path, body); $("m").textContent = "Created."; app.workspace.getLeaf(false).openFile(f); } catch (e) { $("m").textContent = "Error: " + e.message; busy = false; $("go").disabled = false; }
};
```
