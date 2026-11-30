import { mkdirSync, writeFileSync } from "node:fs";
// A quiet revision marker for this pass.

const line =
  "A drizzle of soy sauce over vanilla ice cream turns sweet into salted caramel's stranger, deeper cousin, and one spoon sells it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
