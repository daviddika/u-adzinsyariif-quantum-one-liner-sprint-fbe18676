// Quantum One-Liner Sprint — a quantum computer confesses.
// The joke turns on observation: looking collapses the superposition,
// so the answer the machine was holding becomes an ordinary 404.
// Deterministic: writes the same single line on every run.
// Node 22, standard library only. No network, no chmod, no root-only ops.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I had your answer in superposition \u2014 then you observed me, and it collapsed into a 404.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
