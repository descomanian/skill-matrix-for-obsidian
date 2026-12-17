---
tags: [skill-matrix]
---
# 📘 Skill Matrix guide

Track what you can do, where your gaps are and which stories back your skills up.

## Pages
- **Skills**: your matrix by category. Change a level straight from the list.
- **New skill** / **New story** / **New application**: input pages, no pop-ups.
- **Applications**: a Base (table and card views) to manage all applications: status, date, days since sending. Needs a recent Obsidian with the Bases core plugin (1.9+).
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

Applications are optional. Use **New application** (company, job title, date and, if you like, the pasted job ad). The matrix then counts how often each skill appears in your applications, and the job check can load them. You can also create the notes by hand: `tags: [application]`, `company`, `role`, `sent`, optionally `status` (applied, interview, offer, rejected, withdrawn) and `ad` (the job ad text) in `Skills/Data/Applications/`.

## Trouble?
- Cards missing, code shown instead: enable the **Skill Matrix** plugin (Settings → Community plugins) and open the page in Reading view.
- A copied-in note is missing: run “Reload app without saving”.
