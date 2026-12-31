# Private details

The page at grit.halfedge.dev can be read by anyone, so personal text isn't in the code. It is one JSON text that Nicholas pastes or opens in Settings, Private details. It is kept in `nam_private`, goes into the NAS backup and the JSON export, and comes back with a restore. Never commit a filled-in copy.

Without it the app still logs everything, but the coach note is off and the nicotine cap is a plain 20.

| Field | What it is |
|---|---|
| `v` | Always 1. Required |
| `profile` | Background sent with every coach note. `{life}` becomes the birth and exam line. Required |
| `coach` | Opening of the coach's instructions. Required |
| `medical` | `{ "Label": "text" }`, sent as the standing medical context. Required |
| `coachRules`, `principle` | Rules for the current block, and the closing line |
| `name`, `blockName`, `leaveLabel`, `stationNote`, `vo2Goal` | Short texts |
| `goals` | Extra rows on the block goals card: `[["Label", "goal"]]` |
| `nightNudge` | `{ title, body }`, shown the evening before a tour and on Day 5. `{when}` is filled in |
| `family` | `{ until, before, after }`: which text applies before and from the date |
| `birth` | `{ born, due, lifeDue }`; `{date}` is the birth date from Settings |
| `childcare` | `{ from, weekdays, yes, no }`; Sunday is 0 |
| `exam` | `{ name, notSet, after }`; the date is in Settings |
| `leave` | `{ start, fullUntil, partialUntil, workDay }`, used until leave is changed in Settings |
| `nicotine` | `{ steps, earlier, patch, patchOffAfterZeroDays }`; steps are `{ from, cap }` |

For a new training block, change this file and save it on the phone again; the code keeps only the general parts.
