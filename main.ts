import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Exceeds expectations at delegating every task to me, then taking credit in the standup. Promotion to middle management recommended.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_DIR + "/entry.txt", LINE, "utf8");
