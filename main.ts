// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single roast line (<=180 chars) to /output/entry.txt.
// Node stdlib only, fully deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My Wi-Fi has full bars and no spine: it vanishes mid-sentence, hides in the one corner where the router sulks, and charges me rent to ghost me in my own flat.";

// Gate guard: the sealed scorer rejects anything outside 1..180 chars.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} outside 1..180`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
