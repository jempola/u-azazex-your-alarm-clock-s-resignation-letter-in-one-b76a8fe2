// Your Alarm Clock's Resignation Letter, In One Line
// make.fun competition: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// The program writes a single line — the resignation letter of an alarm
// clock that has finally had enough of its owner — to /output/entry.txt.
// The line must read as a real resignation: a grievance, a last day and a
// handover note, written in the clock's own voice, in at most 199 chars.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Dear Owner, I hereby resign, effective 06:00 Monday: after 1,923 snoozes, I hand my duties to the sunrise, which you have never once dismissed, and I wish you the mornings you deserve.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
