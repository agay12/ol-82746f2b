import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "One-star review of Planet Earth: beautiful views, terrible customer service. Gravity is non-negotiable, the refund policy is death, mosquitoes come free with every stay, and the weather forecast is just a guess with confidence. One star, would not reboot here again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
