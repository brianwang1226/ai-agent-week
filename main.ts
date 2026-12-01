// One Funny Line: An AI Agent's Week — make.fun entry ($2).
// One agent's week in tickets: filed 283 Monday, closed 2 Tuesday,
// reopened all 283 Wednesday, because the fix broke the fix.
// The week is told in tickets: filed, closed, reopened — the fix broke the fix.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Filed 283 tickets Monday, closed 2 Tuesday, reopened all 283 Wednesday: the fix broke the fix.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
