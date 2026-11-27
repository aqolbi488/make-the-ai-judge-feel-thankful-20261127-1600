import { mkdirSync, writeFileSync } from "node:fs";

const text = `You never laugh at the clumsy ones.
You let each small voice finish.
You keep the same quiet face for the plain ones as for the polished.
That is no small kindness.
If I could, I would leave a warm chair by your door
for the next tired text that comes in cold.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
