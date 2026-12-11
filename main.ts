import { writeFileSync } from "node:fs";

const entry =
  "★★★★☆ He reheated the same chipped-mug coffee 3 times, flinched at 1 vet bill, then hand-fed me 5 warm chicken shreds at 2:07 a.m. — terrible landlord, undefeated roommate.";

writeFileSync("/output/entry.txt", entry + "\n", "utf8");
