import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// It validates POST.json (which names the X post URL) and copies it into
// the output directory. All paths resolve from this script's location or
// from the environment — never from process.cwd(), so the program works
// no matter which directory the grader runs it from.

const scriptDir = dirname(fileURLToPath(import.meta.url));

const rawOutDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outDir = isAbsolute(rawOutDir)
  ? rawOutDir
  : join(scriptDir, rawOutDir);

const srcPath = join(scriptDir, "POST.json");
const raw = readFileSync(srcPath, "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error("POST.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object");
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== "string") {
  throw new Error('POST.json must carry a string "url" field');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(srcPath, join(outDir, "POST.json"));

console.log("POST.json copied to " + join(outDir, "POST.json"));
