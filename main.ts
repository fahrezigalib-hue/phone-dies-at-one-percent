// Phone Dies at 1%: One-Line Joke Contest
// Slug: u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
// Entry: 101 characters (gate: UTF-8, 1-140 characters)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My phone at 1% is a hostage negotiator: 'Put the charger down slowly, and nobody loses their photos.'";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
