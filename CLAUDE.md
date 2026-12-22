# NAM Fitness

Follow the halfedge-app-stack skill for stack, sync, backup and deploy decisions. Backups go to backup-receiver (tailnet-only, https://nasferatu.tail9e1138.ts.net:18443).

## App
Single-file PWA (`index.html`, vanilla JS), data in localStorage under `nam_*` keys, served from grit.halfedge.dev via GitHub Pages (`main` deploys). Keep localStorage; no rewrite to React/Dexie until a planned one.

## Icons
Phosphor duotone (MIT, `LICENSE-phosphor.txt`) as one inline SVG sprite at the top of `<body>`; use `phIcon('name')` in JS or `<svg class="ph"><use href="#ph-name"/></svg>` in markup. Add a symbol to the sprite before using a new icon. The lozenge disk is drawn to match.

## Rules
- Never back up or export a secret: `nam_anthropic_key`, `nam_sheets_key`, the backup token and URL stay on the device.
- Use local dates, never `toISOString()` for a calendar day.
- Bump the `CACHE` name in `sw.js` on every deploy.
- Nothing on the NAS changes without Nicholas.

## Backup
`NamBackup` in `index.html` is the localStorage variant of backup-receiver's `backup.ts` (same `halfedge-backup` format, app name `nam-fit`). URL and token are typed in Settings and live under `halfedge-backup:nam-fit:*`, outside `nam_*`. Restore only in a spare browser profile when testing.
Restore tried once on 2026-12-20: fresh Chrome Guest profile on the PC, Connect (server had a backup, auto-push stayed paused), Restore replaced the logs and settings, API keys were left alone. Worked. Phone backup connected the same day (needs the service worker to leave cross-origin requests alone).
