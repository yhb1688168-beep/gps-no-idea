// The GPS Has No Idea Where You Are
// A lost GPS, confidently directing its driver
// to turn left into a lake — and then,
// with total composure, judging their life choices.
// One line, because the GPS only gets one.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `GPS: 'In 200 metres, turn left.' There is no left. There is a lake. I have recalculated your route, your life choices, and frankly, your personality.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(outPath);
