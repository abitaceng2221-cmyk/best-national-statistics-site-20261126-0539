// Entry for make.fun bounty "Make the best national statistics site"
// (best-national-statistics-site-20261126-0539). Node 22, standard library
// only, plus the kit's vendored dossier library.
//
// The site lives in app/ beside this file: plain static files a browser
// opens at app/index.html. This program copies app/ and screenshots/ to
// the output directory and writes dossier.json there with buildDossier from
// vendor/makefun-frontend.ts, so the judge reads exactly what the site is.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps for this bounty: the dossier text, the screenshots, and
// the size of app/. buildDossier enforces them and refuses when past.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("main.ts: wrote dossier.json for the national statistics site");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: no dossier.json written: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

// Confirm the hand-in is whole before the run ends: the output must hold
// the site, its screenshots and the dossier, or the gate has nothing to read.
import { existsSync, statSync } from "node:fs";
for (const needed of ["app/index.html", "dossier.json"]) {
  if (!existsSync(join(out, needed))) throw new Error("main.ts: missing " + needed + " in the output");
}
const shotCount = ["1-overview.jpg", "2-economy.jpg", "3-compare.jpg", "4-overview-phone.jpg"]
  .filter((name) => existsSync(join(out, "screenshots", name))).length;
console.log("main.ts: output holds app/ (" + statSync(join(out, "app", "index.html")).size
  + " byte index.html) and " + shotCount + " of 4 screenshots");
