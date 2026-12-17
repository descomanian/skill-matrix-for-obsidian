# Changelog

## 1.2.0
- New `Applications.base`: manage all applications as a table (all / still open) or as cards grouped by status. Needs the Bases core plugin (Obsidian 1.9+); older versions simply ignore the file.
- New application form has a status field; Skills page has an Applications button.
- Example applications now have a status.

## 1.1.2
- No change to the plugin. The release workflow now creates the release as a draft, attaches `main.js` and `manifest.json`, and only then publishes it, so the files are always there when the release appears.

## 1.1.1
- Added `package-lock.json` so the build can be reproduced exactly (`npm ci`, then `npm run build`).

## 1.1.0
- New page “New application”: add an application with an input form, optionally with the pasted job ad.
- The skill counts and the job check now also use the saved job ad text.
- “New application” button on the Skills page.
- The plugin now only reads the folder a page asks for (for example `Skills/Data/Skills`) instead of listing every file in the vault.
- `main.js` is built from `src/main.js` (`npm run build`); the release workflow checks it and publishes an artifact attestation. The release no longer contains the extra ZIP.
- Manifest description no longer starts with the plugin name.

## 1.0.0
- First release: skill matrix with levels, story bank (STAR), job check, input pages.
- Self-contained plugin, no Dataview needed.
