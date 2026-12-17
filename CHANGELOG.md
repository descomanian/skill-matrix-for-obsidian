# Changelog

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
