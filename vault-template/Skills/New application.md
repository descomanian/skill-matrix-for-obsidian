---
tags: [skill-matrix]
obsidianUIMode: preview
---

```skillmatrix
/* ── ➕ New application (input page, no pop-up) ── */
const BW = "Skills/Data/Applications", root = dv.container; root.classList.add("skf");
const q = s => JSON.stringify(String(s));
const d = new Date(), today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
root.insertAdjacentHTML("beforeend", `<style>
.skf{--l:var(--background-modifier-border);max-width:760px}.skf h1{font-size:1.5em;border:0;margin:2px 0}.skf p.s{color:var(--text-muted);margin:0 0 14px}
.skf .f{border:1px solid var(--l);border-radius:16px;padding:16px;background:var(--background-primary);display:grid;grid-template-columns:1fr 1fr;gap:12px}
.skf label{display:flex;flex-direction:column;gap:4px;font-size:.72em;text-transform:uppercase;letter-spacing:.09em;color:var(--text-faint);font-weight:650}.skf label.w{grid-column:1/-1}
.skf input,.skf select,.skf textarea{font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--l);background:var(--background-secondary);color:var(--text-normal);font-family:inherit;min-height:44px;text-transform:none;letter-spacing:0;font-weight:400}
.skf textarea{min-height:170px;resize:vertical}
.skf .b{grid-column:1/-1;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.skf button{border:1px solid var(--l);background:transparent;color:var(--text-normal);border-radius:999px;padding:11px 20px;cursor:pointer;min-height:44px}.skf button.p{border:0;background:linear-gradient(135deg,#4da3ff,#7b8cff);color:#fff;font-weight:600}
@media(max-width:560px){.skf .f{grid-template-columns:1fr}}</style><h1>➕ New application</h1><p class="s">Creates an application note under “Skills/Data/Applications”. Paste the job ad if you have it: the matrix and the job check then use its text. Manage all applications in “Skills/Applications”.</p>
<div class="f"><label>Company<input id="c" placeholder="e.g. Example Corp"></label><label>Job title<input id="r" placeholder="e.g. Platform Engineer"></label>
<label>Sent on<input id="d" type="date" value="${today}"></label><label>Status<select id="s"><option value="applied">Applied</option><option value="interview">Interview</option><option value="offer">Offer</option><option value="rejected">Rejected</option><option value="withdrawn">Withdrawn</option></select></label>
<label class="w">Job ad (optional, paste the text)<textarea id="a" placeholder="Paste the job ad here"></textarea></label>
<div class="b"><button class="p" id="go">Create application</button><button id="back">Back to skills</button><span id="m"></span></div></div>`);
const $ = id => root.querySelector("#" + id), v = id => $(id).value.trim(); let busy = false;
$("back").onclick = () => app.workspace.openLinkText("Skills/Skills", "", false);
$("go").onclick = async () => {
  if (busy) return; const c = v("c"), r = v("r"); if (!c || !r) { $("m").textContent = "Company and job title are needed."; return; }
  const clean = s => s.replace(/[\\/:*?"<>|\[\]#^]/g, "").replace(/\s+/g, " ").trim();
  const path = `${BW}/${clean(c + " - " + r)}.md`;
  if (app.vault.getAbstractFileByPath(path)) { $("m").textContent = "Already exists."; return; }
  const ad = $("a").value.replace(/\r/g, "").trim();
  const t = ["---", "tags: [application]", `company: ${q(c)}`, `role: ${q(r)}`, `sent: ${v("d") || today}`, `status: ${$("s").value}`, ad ? `ad: ${q(ad)}` : null, "source: form", "---", "", `# ${c} – ${r}`, "", "Notes:", ""].filter(x => x !== null).join("\n");
  busy = true; $("go").disabled = true;
  try { const f = await app.vault.create(path, t); $("m").textContent = "Created."; app.workspace.getLeaf(false).openFile(f); } catch (e) { $("m").textContent = "Error: " + e.message; busy = false; $("go").disabled = false; }
};
```
