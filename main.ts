import { mkdirSync, writeFileSync } from "node:fs";

const text = `I am only a few lines long.
Most eyes leave halfway.
You stayed to the last word.
Now I can rest,
like a seed in dark soil,
glad to have been held
all the way through.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
