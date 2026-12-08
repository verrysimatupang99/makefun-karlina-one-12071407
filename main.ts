import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const artifactPath = join(outputDirectory, "entry.txt");
const culprit = "The 1% rollout";
const metricDefense = "protected the error budget";
const humanCost = "it failed only 18,204 customers with payments in flight";
const excuse = `${culprit} ${metricDefense}: ${humanCost}.`;

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(artifactPath, excuse, "utf8");
