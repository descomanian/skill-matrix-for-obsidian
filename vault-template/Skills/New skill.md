---
tags: [skill-matrix]
obsidianUIMode: preview
---

```skillmatrix
/* ── ➕ New skill (input page, no pop-up) ── */
const SKD = "Skills/Data/Skills", root = dv.container; root.classList.add("skf");
const kats = [...new Set(dv.pages(`"${SKD}"`).where(p => (p.tags || []).includes("skill")).map(p => String(p.category || "Other")))].sort();
const q = s => JSON.stringify(String(s));
root.insertAdjacentHTML("beforeend", `<style>
.skf{--l:var(--background-modifier-border);max-width:760px}.skf h1{font-size:1.5em;border:0;margin:2px 0}.skf p.s{color:var(--text-muted);margin:0 0 14px}
.skf .f{border:1px solid var(--l);border-radius:16px;padding:16px;background:var(--background-primary);display:grid;grid-template-columns:1fr 1fr;gap:12px}
.skf label{display:flex;flex-direction:column;gap:4px;font-size:.72em;text-transform:uppercase;letter-spacing:.09em;color:var(--text-faint);font-weight:650}.skf label.w{grid-column:1/-1}
.skf input,.skf select,.skf textarea{font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--l);background:var(--background-secondary);color:var(--text-normal);font-family:inherit;min-height:44px;text-transform:none;letter-spacing:0;font-weight:400}
.skf .b{grid-column:1/-1;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.skf button{border:1px solid var(--l);background:transparent;color:var(--text-normal);border-radius:999px;padding:11px 20px;cursor:pointer;min-height:44px}.skf button.p{border:0;background:linear-gradient(135deg,#4da3ff,#7b8cff);color:#fff;font-weight:600}
@media(max-width:560px){.skf .f{grid-template-columns:1fr}}</style><h1>➕ New skill</h1><p class="s">Creates a skill note under “Skills/Data”. Leave the level empty if you are not sure about it.</p>
<div class="f"><label>Name<input id="n" placeholder="e.g. Terraform"></label><label>Category<input id="k" list="kl" placeholder="Programming"><datalist id="kl">${kats.map(k => `<option value="${k.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">`).join("")}</datalist></label>
<label>Level<select id="s"><option value="">not set</option><option value="basic">Basic</option><option value="working">Working</option><option value="expert">Expert</option></select></label><label>Since (year)<input id="y" inputmode="numeric" placeholder="2023"></label>
<label class="w">Evidence (comma separated: project, internship, certificate)<input id="w"></label><label class="w">Search terms for job titles (comma separated)<input id="b" placeholder="terraform, iac"></label>
<div class="b"><button class="p" id="go">Create skill</button><button id="back">Back to skills</button><span id="m"></span></div></div>`);
const $ = id => root.querySelector("#" + id), v = id => $(id).value.trim(); let busy = false;
$("back").onclick = () => app.workspace.openLinkText("Skills/Skills", "", false);
$("go").onclick = async () => {
  if (busy) return; const n = v("n"); if (!n) { $("m").textContent = "Name is missing."; return; }
  const fn = ("Skill " + n).replace(/[\\/:*?"<>|\[\]#^]/g, "").replace(/\s+/g, " ").trim(), path = `${SKD}/${fn}.md`;
  if (app.vault.getAbstractFileByPath(path)) { $("m").textContent = "Already exists."; return; }
  const list = k => v(k).split(",").map(x => x.trim()).filter(Boolean).map(x => "  - " + q(x)).join("\n");
  const t = ["---", "tags: [skill]", `name: ${q(n)}`, `category: ${q(v("k") || "Other")}`, `level: ${v("s")}`, `since: ${v("y")}`, "evidence:", list("w") || "  - ", "keywords:", list("b") || `  - ${q(n.toLowerCase())}`, "source: form", "---", "", `# ${n}`, ""].join("\n");
  busy = true; $("go").disabled = true;
  try { const f = await app.vault.create(path, t); $("m").textContent = "Created."; app.workspace.getLeaf(false).openFile(f); } catch (e) { $("m").textContent = "Error: " + e.message; busy = false; $("go").disabled = false; }
};
```
