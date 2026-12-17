---
tags: [skill-matrix]
obsidianUIMode: preview
---

```skillmatrix
/* ── 🧰 Skills · Matrix, gaps, links to stories and applications ── */
const SKD = "Skills/Data/Skills", STD = "Skills/Data/Stories", BW = "Skills/Data/Applications", root = dv.container; root.classList.add("sk");
const go = { skill: "Skills/New skill", story: "Skills/New story", application: "Skills/New application", applications: "Skills/Applications.base", stories: "Skills/Stories", check: "Skills/Job check" };
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const rx = t => new RegExp("(^|[^a-z0-9äöüß+#])" + t.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z0-9äöüß+#])");
const arr = v => v == null || v === "" ? [] : (Array.isArray(v) ? v : (v.values ? v.values : [v])).map(String);
const skills = dv.pages(`"${SKD}"`).where(p => (p.tags || []).includes("skill")).array().map(p => ({ p, name: String(p.name || p.file.name), kat: String(p.category || "Other"), st: p.level ? String(p.level) : "", seit: p.since ? String(p.since) : "", ev: arr(p.evidence), rxs: arr(p.keywords).map(rx), n: 0 }));
const texte = dv.pages(`"${BW}"`).where(p => (p.tags || []).includes("application")).array().map(p => (String(p.company || "") + " " + String(p.role || "") + " " + String(p.ad || "")).toLowerCase());
skills.forEach(s => { s.n = texte.filter(t => s.rxs.some(r => r.test(t))).length; });
const stories = dv.pages(`"${STD}"`).where(p => (p.tags || []).includes("story")).array();
const STL = { basic: ["Basic", "#f0a63a"], working: ["Working", "#4da3ff"], expert: ["Expert", "#34b36b"], "": ["not set", "#8b94a3"] };
root.insertAdjacentHTML("beforeend", `<style>
.sk{--sk-line:var(--background-modifier-border);--sk-blue:#4da3ff;font-size:14px}.sk *{box-sizing:border-box}
.sk .k-hero{border:1px solid var(--sk-line);border-radius:20px;padding:20px 22px;margin-bottom:14px;background:linear-gradient(135deg,color-mix(in srgb,#34b36b 14%,transparent),color-mix(in srgb,#4da3ff 12%,transparent))}
.sk .k-hero small{font-size:.68em;text-transform:uppercase;letter-spacing:.12em;color:var(--text-faint);font-weight:650}.sk .k-hero h1{font-size:1.55em;margin:4px 0;letter-spacing:-.03em;border:0}.sk .k-hero p{margin:0;color:var(--text-muted)}
.sk .k-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:10px;margin-bottom:14px}.sk .k-kpi div{border:1px solid var(--sk-line);border-radius:16px;padding:12px 14px;background:var(--background-primary)}.sk .k-kpi b{display:block;font-size:1.6em}.sk .k-kpi span{font-size:.68em;text-transform:uppercase;letter-spacing:.1em;color:var(--text-faint)}
.sk .k-btns{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.sk .k-btn{border:1px solid var(--sk-line);background:transparent;color:var(--text-normal);border-radius:999px;padding:10px 18px;cursor:pointer;min-height:42px}.sk .k-btn.p{border:0;background:linear-gradient(135deg,var(--sk-blue),#7b8cff);color:#fff;font-weight:600}
.sk .k-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(360px,1fr));gap:14px}.sk .k-card{border:1px solid var(--sk-line);border-radius:16px;padding:14px 16px;background:var(--background-primary)}.sk .k-card.w{grid-column:1/-1}
.sk .k-lab{font-size:.68em;text-transform:uppercase;letter-spacing:.11em;color:var(--text-faint);font-weight:650;display:block;margin-bottom:8px}
.sk .k-row{display:grid;grid-template-columns:minmax(120px,1.4fr) 118px minmax(60px,1fr) 56px;gap:10px;align-items:center;padding:6px 0;border-top:1px solid color-mix(in srgb,var(--sk-line) 60%,transparent);font-size:.9em}.sk .k-row:first-of-type{border-top:0}
.sk .k-row select{font-size:14px;padding:6px 8px;border-radius:10px;border:1px solid var(--sk-line);background:var(--background-secondary);color:var(--text-normal);min-height:36px}
.sk .k-row .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sk .k-row .nm a{color:var(--text-normal);text-decoration:none}.sk .k-row .nm small{display:block;color:var(--text-faint);font-size:.78em;white-space:normal}
.sk .k-bar{display:block;height:8px;border-radius:99px;background:color-mix(in srgb,var(--text-faint) 18%,transparent);overflow:hidden}.sk .k-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--sk-blue),#8b7cff);border-radius:99px}.sk .k-n{text-align:right;color:var(--text-muted);font-size:.85em}
.sk .k-chip{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.78em;color:#fff;font-weight:600}
@media(max-width:560px){.sk .k-row{grid-template-columns:1fr 110px 44px}.sk .k-row .bc{display:none}}
</style>`);
const offen = skills.filter(s => !s.st).length;
root.insertAdjacentHTML("beforeend", `<div class="k-hero"><small>Skills</small><h1>${skills.length} ${skills.length === 1 ? 'skill' : 'skills'}, ${stories.length} ${stories.length === 1 ? 'story' : 'stories'}</h1><p>${skills.length ? offen + (offen === 1 ? ' level' : ' levels') + ' not set yet. A level is only shown where you set it yourself.' : 'Nothing here yet. Create your first skill with “➕ New skill” and the matrix fills itself.'}</p></div>
<div class="k-kpi"><div><b>${skills.length}</b><span>Skills</span></div><div><b>${skills.filter(s => s.st === "expert").length}</b><span>Expert</span></div><div><b>${skills.filter(s => s.st === "working").length}</b><span>Working</span></div><div><b>${skills.filter(s => s.st === "basic").length}</b><span>Basic</span></div><div><b>${offen}</b><span>Not set</span></div><div><b>${stories.length}</b><span>Stories</span></div></div>
<div class="k-btns"><button class="k-btn p" data-go="check">🎯 Job check</button><button class="k-btn" data-go="skill">➕ New skill</button><button class="k-btn" data-go="story">➕ New story</button><button class="k-btn" data-go="application">➕ New application</button><button class="k-btn" data-go="applications">📋 Applications</button><button class="k-btn" data-go="stories">📖 Stories</button></div>`);
root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => app.workspace.openLinkText(go[b.dataset.go], "", false));
const row = (s, sel) => `<div class="k-row"><span class="nm"><a class="internal-link" data-href="${esc(s.p.file.path)}" href="${esc(s.p.file.path)}">${esc(s.name)}</a>${s.since ? `<small>since ${esc(s.since)}</small>` : ""}</span>${sel ? `<select data-p="${esc(s.p.file.path)}">${["", "basic", "working", "expert"].map(v => `<option value="${v}"${v === s.st ? " selected" : ""}>${v ? STL[v][0] : "Set level"}</option>`).join("")}</select>` : `<span><span class="k-chip" style="background:${STL[s.st][1]}">${STL[s.st][0]}</span></span>`}<span class="bc"><span class="k-bar"><i style="width:${Math.min(100, s.n * 100 / Math.max(1, ...skills.map(x => x.n)))}%"></i></span></span><span class="k-n" title="Applications (title or saved job ad) that mention this skill">${s.n}</span></div>`;
const lue = skills.filter(s => s.n > 0 && (!s.st || s.st === "basic")).sort((a, b) => b.n - a.n).slice(0, 12);
const kats = [...new Set(skills.map(s => s.kat))];
root.insertAdjacentHTML("beforeend", `<div class="k-grid"><div class="k-card w"><span class="k-lab">Gaps: often asked for, but only basic level or not set</span>${lue.length ? lue.map(s => row(s, false)).join("") : "<span style='color:var(--text-muted)'>No gaps found.</span>"}<div style="color:var(--text-faint);font-size:.78em;margin-top:8px">The number on the right counts applications whose job title or saved job ad mentions the skill. Add applications with “New application”.</div></div>
${kats.map(k => `<div class="k-card"><span class="k-lab">${esc(k)}</span>${skills.filter(s => s.kat === k).sort((a, b) => b.n - a.n).map(s => row(s, true)).join("")}</div>`).join("")}</div>`);
root.querySelectorAll("select[data-p]").forEach(sel => sel.onchange = async () => {
  const f = app.vault.getAbstractFileByPath(sel.dataset.p); if (!f) return;
  await app.fileManager.processFrontMatter(f, fm => { fm.level = sel.value || null; });
});
```
