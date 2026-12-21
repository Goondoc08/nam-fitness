# NAM Fitness

Follow the halfedge-app-stack skill for stack, sync, backup and deploy decisions. Backups go to backup-receiver (tailnet-only, https://nasferatu.tail9e1138.ts.net:18443).

## App
Single-file PWA (`index.html`, vanilla JS), data in localStorage under `nam_*` keys, served from grit.halfedge.dev via GitHub Pages (`main` deploys). Keep localStorage; no rewrite to React/Dexie until a planned one.

## Rules
- Never back up or export a secret: `nam_anthropic_key`, `nam_sheets_key`, the backup token and URL stay on the device.
- Use local dates, never `toISOString()` for a calendar day.
- Bump the `CACHE` name in `sw.js` on every deploy.
- Nothing on the NAS changes without Nicholas.
