import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse = "I blame the cost optimizer: production looked idle at 03:00 UTC, so it right-sized checkout's primary Postgres cluster to zero.";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), excuse, "utf8");
