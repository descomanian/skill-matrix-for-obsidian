# Skill Matrix for Obsidian

Track what you can do, see where your gaps are, and keep the stories that prove your skills. Everything lives as plain notes in your vault, on pages that look like a dashboard. **No Dataview and no other plugin needed**: a tiny plugin is included in this repo.

<p align="center">
  <img src="docs/skills.png" alt="Skill Matrix page: key figures, gaps and skills by category with level drop-downs" width="640">
</p>

## What you get

| Page | What it does |
|---|---|
| **Skills** | Your matrix by category with levels. Change a level straight from the list. Shows the gaps: skills that show up often in your applications but where you only have a basic level. |
| **New skill** | Input form (no pop-ups). Creates one note per skill. |
| **New story** | Input form for STAR stories (situation, task, action, result) linked to your skills. |
| **New application** | Input form for an application (company, job title, date, optional pasted job ad). |
| **Stories** | Your story bank. |
| **Job check** | Paste a job ad or title. You see matching skills, gaps and the stories that fit. |

Works in Reading view on desktop and mobile. The layout adapts to narrow screens and uses your theme's colours.

## Screenshots

| Job check | Story bank |
|---|---|
| <img src="docs/job-check.png" alt="Job check: pasted job ad with matching skills, gaps and matching stories" width="380"> | <img src="docs/stories.png" alt="Story bank with one STAR story" width="380"> |

| New skill | New story | New application |
| Applications | Base with table and card views for all applications, grouped by status (needs the Bases core plugin, Obsidian 1.9+) |
|---|---|---|
| <img src="docs/new-skill.png" alt="New skill input form" width="250"> | <img src="docs/new-story.png" alt="New story input form with skill chips" width="250"> | <img src="docs/new-application.png" alt="New application input form with pasted job ad" width="250"> |

| Light theme |
|---|
| <img src="docs/skills-light.png" alt="Skills page in a light theme" width="250"> |

The screenshots show the sample data from `examples/`.

## Requirements
- Obsidian 1.4 or newer
- Community plugins allowed (Settings → Community plugins → turn off Restricted mode)

## Install

1. On GitHub press **Code → Download ZIP** and unzip it, or take `main.js` and `manifest.json` from the [latest release](../../releases/latest).
2. Copy `main.js` and `manifest.json` to `<your vault>/.obsidian/plugins/skill-matrix/` (create the folder). If you cannot see `.obsidian`, show hidden files.
3. Copy the folder `vault-template/Skills` to `<your vault>/Skills`.
4. In Obsidian open Settings → Community plugins, press refresh, and enable **Skill Matrix**.
5. Open `Skills/Skills`.

**Try it with sample data:** copy `examples/Skills/Data` over `<your vault>/Skills/Data`. Delete the sample notes when you are done.

## Use it
1. **New skill**: name, category, level (Basic, Working, Expert or not set), since when, evidence, search terms. One note per skill appears under `Skills/Data/Skills`.
2. **Skills**: your matrix. Pick levels from the drop-down.
3. **New story**: write a STAR story and tick the skills it proves.
4. **Job check**: paste a job ad to see what matches and where you have gaps.
5. **New application**: optional. Add the jobs you applied for, with the pasted job ad if you like. The matrix then counts how often each skill is asked for, and the job check can load the application.

### Search terms
Each skill has `keywords`. The job check and the application counts match these words in the text (whole words, case-insensitive). Add synonyms, for example `k8s` for Kubernetes.

## Data format
Everything is a normal note. You can create, edit or import them without the plugin.

```yaml
# Skills/Data/Skills/Skill Docker.md
tags: [skill]
name: "Docker"
category: "DevOps"
level: working          # basic | working | expert | empty
since: 2023
evidence:
  - "Side project"
keywords:
  - "docker"
```

```yaml
# Skills/Data/Stories/Story Cut deploy time in half.md
tags: [story]
title: "Cut deploy time in half"
skills:
  - "[[Skill Docker]]"
situation: "..."
task: "..."
action: "..."
result: "..."
```

```yaml
# Skills/Data/Applications/Example Corp - Platform Engineer.md   (optional)
tags: [application]
company: "Example Corp"
role: "Platform Engineer"
sent: 2026-01-15
ad: "Job ad text (optional)"
```

## Change folders or wording
The folder names are constants at the top of each page (`const SKD = ...`). Change them there if you want the data elsewhere. All page text is plain English inside the page, so you can translate it.

## How it works
The pages contain a code block of type `skillmatrix`. The plugin runs that block and gives it a small `dv` object (`dv.pages("folder")`, `dv.container`) built on Obsidian's metadata cache. That is why Dataview is not needed. Pages refresh when notes are created, changed or deleted, but not while you are typing in a field.

## Security note
Like Dataview's JS queries, the plugin **runs code that is written in your notes**. Only use pages from sources you trust, and review the code blocks before you copy in pages from others.

## Tips
- The pages show their note properties on top. For a cleaner look set Settings → Editor → Properties in document → Hidden.
- The plugin only needs a folder called `Skills` in the vault root. If you already have one, copy the pages into another folder and change the `const SKD`, `STD`, `BW` and page paths at the top of each page (see "Change folders or wording").

## Troubleshooting
- **I see code instead of cards**: the plugin is not enabled, or the note is in editing mode. Enable it, reload the app (command palette: *Reload app without saving*), open the page in Reading view.
- **A note I copied in is missing**: reload the app once.
- **Nothing shows on mobile**: Community plugins must be enabled on the phone too (Settings → Community plugins).

## Limits
- English interface only (you can edit the text in the pages).
- Tested on desktop (Obsidian 1.15, Windows, fresh vault, dark and light theme). The layout is built to work on tablet and phone, but report problems you find.
- Not in the Obsidian community plugin directory, install it manually as above.

## License
MIT, see [LICENSE](LICENSE).

## Build
`main.js` is generated from `src/main.js`: run `npm run build` (Node 18 or newer, no dependencies). The release workflow rebuilds it, checks it matches the committed file, and attaches a GitHub artifact attestation.
