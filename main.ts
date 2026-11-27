// DealHunt hand-in (Node 22, standard library only).
//
// What it does: takes the static site in this repo's app/ folder and the
// browser screenshots in screenshots/, copies both into the hand-in
// directory, and writes dossier.json there with the make.fun dossier
// builder vendored at vendor/makefun-frontend.ts. The dossier is the
// summary the scorer reads: the screenshots, the first-load files and
// bytes, and the source listing. vendor/makefun-frontend.ts is the kit's
// copy, untouched, so the dossier matches what the scorer builds itself.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Gate: refuse to hand in a broken entry instead of letting the scorer
// find it. Checks the copied hand-in, not the repo, so what is checked
// is exactly what is handed in.
function validateHandIn(dir) {
  const problems = [];
  if (!existsSync(join(dir, "app", "index.html"))) {
    problems.push("app/index.html is missing");
  }
  const shotsDir = join(dir, "screenshots");
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((f) => !f.startsWith("."))
    : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`expected 3 or 4 screenshots, found ${shots.length}`);
  }
  for (const shot of shots) {
    const bytes = statSync(join(shotsDir, shot)).size;
    if (bytes > 262144) problems.push(`${shot} is ${bytes} bytes, over 256 KiB`);
  }
  if (problems.length > 0) {
    throw new Error("hand-in failed validation: " + problems.join("; "));
  }
}

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const handInDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The site itself: plain static files, opened at app/index.html.
mkdirSync(handInDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(handInDir, "app"), { recursive: true });

// The screenshots: real renders of the site in a browser, first by name
// is the cover, one of them a phone-size view.
mkdirSync(join(handInDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(handInDir, "screenshots"), {
    recursive: true,
  });
}

// The dossier, with the scorer's own caps: text at most 160 KiB, at most
// 4 screenshots of at most 256 KiB each, app/ at most 993 entries and
// 16 MiB. Only the text cap shapes the bytes; the rest refuse an entry
// the scorer would refuse too. Validate first, then write, then confirm
// the dossier itself fits the 1.5 MiB cap.
validateHandIn(handInDir);
const dossierPath = join(handInDir, "dossier.json");
writeFileSync(
  dossierPath,
  buildDossier(handInDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
if (statSync(dossierPath).size > 1572864) {
  throw new Error("dossier.json is over the 1.5 MiB cap");
}
