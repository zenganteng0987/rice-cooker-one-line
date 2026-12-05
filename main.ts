import * as fs from "node:fs";

const line =
  "You tap my lid three times before every meal like I'm a magic lamp, so tonight I grant your wish: the rice is burnt.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
