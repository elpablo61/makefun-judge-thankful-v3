import { mkdirSync, writeFileSync } from "node:fs";

const text = "At seven, rain on the tin roof. Your mother butters toast at the counter and slides the crust to the sparrow on the sill. The sparrow takes it. She pours the tea, sets the cup where your hands can find it without looking, and sits down across from you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
