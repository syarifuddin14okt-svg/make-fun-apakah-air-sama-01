// apakah-air-sama-01 — make.fun entry for
// "Apakah semua air sama?"
// (u-coral-stork-91-apakah-semua-air-sama-09b3382a).
//
// Writes one witty one-line answer in Indonesian to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line (revised): sharper than the first draft — three waters,
// three prices, and a twist closer. Rain falls free, gallon water
// is sold dear, your tears come out without permission; the punch
// lands on "sama-sama basah, beda nasib" (same wetness, different
// fate), which answers "no" while conceding the one thing they share.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak: air hujan jatuh gratis, air galon dijual mahal, air matamu keluar tanpa izin — sama-sama basah, beda nasib.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-140 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
