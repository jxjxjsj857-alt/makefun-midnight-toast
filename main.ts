/**
 * The Midnight Toast Recipe Contest.
 *
 * One thick slice of white bread, three pantry staples, three minutes.
 * The twist is brown sugar crackled over hot buttered toast: the sugar
 * melts just enough to go toffee-sweet and shatter-crisp on top while
 * the middle stays soft, and the cinnamon makes the whole kitchen
 * smell like a bakery at midnight. No pan, no special equipment —
 * a toaster and a knife are the whole kitchen.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Midnight Brown-Sugar Cinnamon Crunch Toast: Toast one thick slice of white bread until golden and crisp at the edges. While it is still hot, spread 1 tbsp salted butter edge to edge so it melts into the crumb. Stir 1 tbsp brown sugar with a pinch of ground cinnamon, scatter it over the butter, and toast 30 seconds more until the sugar just starts to crackle. The butter turns toffee-sweet, the cinnamon smells like a bakery at midnight, and the top goes shatter-crisp while the middle stays soft. Eat it warm, standing over the plate — three minutes, one knife, no washing up.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
