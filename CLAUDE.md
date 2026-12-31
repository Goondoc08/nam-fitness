# NAM Fitness

Follow the halfedge-app-stack skill for stack, sync, backup and deploy decisions. Backups go to backup-receiver (tailnet-only, https://nasferatu.tail9e1138.ts.net:18443).

## App
Single-file PWA (`index.html`, vanilla JS), data in localStorage under `nam_*` keys, served from grit.halfedge.dev by Cloudflare Pages (project `nam-fit`, `main` deploys; `build-site.sh` picks the files that are published). Keep localStorage; no rewrite to React/Dexie until a planned one.

## Icons
Phosphor duotone (MIT, `LICENSE-phosphor.txt`) as one inline SVG sprite at the top of `<body>`; use `phIcon('name')` in JS or `<svg class="ph"><use href="#ph-name"/></svg>` in markup. Add a symbol to the sprite before using a new icon. The lozenge disk is drawn to match.

## Rules
- Never back up or export a secret: `nam_anthropic_key`, `nam_sheets_key`, the backup token and URL stay on the device.
- The published page is public even though the repo is private: no health notes, family details, sheet ID or real data in `index.html` or `sw.js`. They go in the private details (Settings, `nam_private`), described in `docs/private-details.md`. `node --test` looks for slips.
- Use local dates, never `toISOString()` for a calendar day.
- Every deploy gets a new version: raise `APP_VERSION` in `index.html` and `CACHE` in `sw.js` to the same number, and rewrite `UPDATE_NOTES`. The last part is a build number that only goes up (3.9.40, 3.9.41, 4.0.42). `node --test` checks they match.
- Merging to `main` publishes the site. `.github/workflows/deploy.yml` tests, publishes to Cloudflare Pages, then makes the GitHub Release ("NAM Fit 3.9.40, December 31, 2026").
- Nothing on the NAS changes without Nicholas.

## Backup
`NamBackup` in `index.html` is the localStorage variant of backup-receiver's `backup.ts` (same `halfedge-backup` format, app name `nam-fit`). URL and token are typed in Settings and live under `halfedge-backup:nam-fit:*`, outside `nam_*`. Restore only in a spare browser profile when testing.
Restore tried once on 2026-12-20: fresh Chrome Guest profile on the PC, Connect (server had a backup, auto-push stayed paused), Restore replaced the logs and settings, API keys were left alone. Worked. Phone backup connected the same day (needs the service worker to leave cross-origin requests alone).
