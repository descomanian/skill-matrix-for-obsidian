---
tags: [skill-matrix]
---
# 📘 Skill Matrix guide

Track what you can do, where your gaps are and which stories back your skills up.

## Pages
- **Skills**: your matrix by category. Change a level straight from the list.
- **New skill** / **New story**: input pages, no pop-ups.
- **Stories**: your story bank (STAR: situation, task, action, result).
- **Job check**: paste a job ad, see matching skills, gaps and stories.

## Data
Everything is plain notes under `Skills/Data/`, so it stays readable without the plugin.

```yaml
# Skills/Data/Skills/Skill Docker.md
tags: [skill]
name: "Docker"
category: "DevOps"
level: working        # basic, working, expert or empty
since: 2023
evidence:
  - "Side project"
keywords:             # used by the job check
  - "docker"
```

Optional: put notes with `tags: [application]`, `company`, `role` and `sent` into `Skills/Data/Applications/`. The matrix then counts how often each skill appears in your applications.

## Trouble?
- Cards missing, code shown instead: enable the **Skill Matrix** plugin (Settings → Community plugins) and open the page in Reading view.
- A copied-in note is missing: run “Reload app without saving”.
