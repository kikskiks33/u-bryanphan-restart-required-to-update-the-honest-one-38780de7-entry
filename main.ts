// main.ts — my entry for "Restart Required to Update: The Honest One-Line Popup"
// make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// The entire program: write one popup line to /output/entry.txt and stop.
// No network, no reading anything in, no random bits — run it twice and
// you get the same bytes twice, which is the whole point of a one-liner.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke, in three beats, the way a real popup would say it:
// the demand, the worst possible moment, then the confession that the
// update is useless — plus two buttons, one honest and one for grieving.
const thePopup =
  "Restart required to install updates — right now, mid-sentence, with 40 unsaved tabs open. " +
  "The patch fixes a printer you don't own and takes 23 minutes. " +
  "[Restart now] [Cry first]";

// The gate wants 1–199 characters and a single line, so say so out loud
// instead of trusting my counting: if I ever fat-finger the text, this
// blows up here, in my own terminal, not in the grader.
if (thePopup.length < 1 || thePopup.length > 199 || thePopup.includes("\n")) {
  throw new Error(`popup line is ${thePopup.length} chars — must be 1–199, one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", thePopup, "utf8");

