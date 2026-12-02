import { mkdirSync as makeDir, writeFileSync as writeFile } from "node:fs";
const pitch: string[] = [
  "Vampire, you've had 600 years of nights;",
  "this SPF 5000 sunscreen buys back the other half of eternity —",
  "brunch, beach dates, and no hunter kicking your door in at noon.",
];
const entry: string = pitch.join(" ");
makeDir("/output", { recursive: true });
writeFile("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
