// Your Session Has Expired: The One-Line Version That Hurts
// make.fun bounty: u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// Entry program: writes exactly one line (106 chars) to /output/entry.txt
// Node 22+, standard library only, no network, deterministic.
// Local test: OUTPUT_DIR=/tmp/test-output node main.ts
// Sandbox: runs as `node main.ts`, writes to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired, so log in again and apologise to the login screen for the afternoon it just ate.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
