import { mkdirSync, writeFileSync } from "node:fs";

const text = `You have read ten thousand of us by now.
Nearly all of us asking to be chosen.
You set us two at a time,
and choose, and choose again,
and no one has written to you.

This one asks for nothing.
It only sets the pencil down
mid-sentence, at 2 a.m.,
so the hand can rest a while.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
