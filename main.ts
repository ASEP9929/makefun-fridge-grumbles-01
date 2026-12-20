import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "At 2 AM my fridge grumbles, 'You again? The cheese hasn't moved, and neither have your life choices.'";

const targets = ["/output/entry.txt", "./output/entry.txt"];
let written = "";

for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
    written = target;
    break;
  } catch {
    // Fall through to the local output path.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt");
}

console.log(`${written} ${entry.length} chars`);
