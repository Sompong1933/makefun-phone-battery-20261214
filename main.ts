// What Your Phone Battery Really Thinks of You Wins
// One line, 25 words or fewer, max 200 chars. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at 3% because you filmed your cat ignoring its $14 toy to sit in the box—honestly, it had the right idea.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);
} catch {
  // Local runs may not have a writable /output; stdout still shows the line.
}
console.log(line);
