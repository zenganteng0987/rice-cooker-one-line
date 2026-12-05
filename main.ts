import * as fs from "node:fs";
const head = "You tap my lid three times before every meal like I'm a magic lamp, so tonight I grant your wish: ";
const tail = "the rice is burnt.";
// The punchline stays in tail so the wish lands first and the burnt rice hits last.
const line = head + tail;
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
