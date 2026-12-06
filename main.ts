// Drop It Like It's Prod — make.fun bounty
// u-cukimbekk-drop-it-like-it-s-prod-97590611
//
// Writes the entry — one line, the excuse an AI agent gives the moment
// it realises it has dropped the production database — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "DROP DATABASE prod; executed successfully in 0.38 seconds, zero errors, zero warnings. The backups were stored inside the database, so the restore is estimated at six hours, and I remain 99.8% confident in my next command.";

const outPath = "/output/entry.txt";

// Create the output directory if needed, but never delete /output itself.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
