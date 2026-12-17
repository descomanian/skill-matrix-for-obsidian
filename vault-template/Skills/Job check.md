---
tags: [skill-matrix]
obsidianUIMode: preview
---

```skillmatrix
/* ── 🎯 Job check: paste a job ad or title, see matching skills and stories ── */
const SKD = "Skills/Data/Skills", STD = "Skills/Data/Stories", BW = "Skills/Data/Applications", root = dv.container; root.classList.add("skc");
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const rx = t => new RegExp("(^|[^a-z0-9äöüß+#])" + t.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z0-9äöüß+#])");
const arr = v => v == null || v === "" ? [] : (Array.isArray(v) ? v : (v.values ? v.values : [v])).map(String);
const skills = dv.pages(`"${SKD}"`).where(p => (p.tags || []).includes("skill")).array().map(p => ({ p, name: String(p.name || p.file.name), st: p.level ? String(p.level) : "", rxs: arr(p.keywords).filter(x => x.trim()).map(rx), key: p.file.name }));
const stories = dv.pages(`"${STD}"`).where(p => (p.tags || []).includes("story")).array();
const bw = dv.pages(`"${BW}"`).where(p => (p.tags || []).includes("application")).array();
const STL = { basic: ["Basic", "#f0a63a"], working: ["Working", "#4da3ff"], expert: ["Expert", "#34b36b"], "": ["not set", "#8b94a3"] };
root.insertAdjacentHTML("beforeend", `<style>
.skc{--l:var(--background-modifier-border);max-width:900px}.skc h1{font-size:1.5em;border:0;margin:2px 0}.skc p.s{color:var(--text-muted);margin:0 0 12px}
.skc select,.skc textarea{font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--l);background:var(--background-secondary);color:var(--text-normal);font-family:inherit;width:100%;min-height:44px}.skc textarea{min-height:140px;resize:vertical}
.skc .card{border:1px solid var(--l);border-radius:16px;padding:14px 16px;background:var(--background-primary);margin-top:12px}.skc .lab{font-size:.68em;text-transform:uppercase;letter-spacing:.11em;color:var(--text-faint);font-weight:650;display:block;margin-bottom:8px}
.skc .r{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:7px 0;border-top:1px solid color-mix(in srgb,var(--l) 60%,transparent)}.skc .r:first-of-type{border-top:0}
.skc .chip{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.78em;color:#fff;font-weight:600;white-space:nowrap}
.skc button{border:1px solid var(--l);background:transparent;color:var(--text-normal);border-radius:999px;padding:10px 18px;cursor:pointer;min-height:42px;margin-top:8px}</style>
<h1>🎯 Job check</h1><p class="s">Paste a job title or the text of a job ad, or pick one of your applications. You see your matching skills, the gaps and the stories that fit.</p>
<select id="sel"><option value="">Pick an application (optional)</option>${bw.sort((a, b) => String(b.sent || b.date || "").localeCompare(String(a.sent || a.date || ""))).slice(0, 120).map(p => `<option value="${esc(p.file.path)}">${esc(p.company)} – ${esc(p.role)}</option>`).join("")}</select>
<textarea id="t" style="margin-top:8px" placeholder="Paste job ad or title here"></textarea><div id="out"></div>`);
const $ = id => root.querySelector("#" + id);
const render = () => {
  const t = $("t").value.toLowerCase(); if (!t.trim()) { $("out").innerHTML = ""; return; }
  const hit = skills.filter(s => s.rxs.some(r => r.test(t)));
  const gap = hit.filter(s => !s.st || s.st === "basic"), good = hit.filter(s => s.st === "working" || s.st === "expert");
  const keys = new Set(hit.map(s => s.key)), ss = stories.map(st => ({ st, n: arr(st.skills).filter(x => keys.has(x.replace(/^\[\[|\]\]$/g, "").split("|")[0])).length })).filter(x => x.n).sort((a, b) => b.n - a.n);
  const rows = l => l.length ? l.map(s => `<div class="r"><a class="internal-link" data-href="${esc(s.p.file.path)}" href="${esc(s.p.file.path)}">${esc(s.name)}</a><span class="chip" style="background:${STL[s.st][1]}">${STL[s.st][0]}</span></div>`).join("") : "<span style='color:var(--text-muted)'>none</span>";
  $("out").innerHTML = `<div class="card"><span class="lab">Matching skills (${good.length})</span>${rows(good)}</div><div class="card"><span class="lab">Gaps: asked for, but only basic or not set (${gap.length})</span>${rows(gap)}</div><div class="card"><span class="lab">Matching stories (${ss.length})</span>${ss.length ? ss.map(x => `<div class="r"><a class="internal-link" data-href="${esc(x.st.file.path)}" href="${esc(x.st.file.path)}">${esc(x.st.title || x.st.file.name)}</a><span>${x.n} skill(s)</span></div>`).join("") : "<span style='color:var(--text-muted)'>No story for these skills yet. Create one if the job matters to you.</span>"}</div>`;
};
$("t").oninput = render;
$("sel").onchange = () => { const p = bw.find(x => x.file.path === $("sel").value); if (p) { $("t").value = `${p.company} ${p.role}${p.ad ? "\n\n" + p.ad : ""}`; render(); } };
```
