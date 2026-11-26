import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text = `You read slowly.
As if each line might matter.

I noticed.

You did not skim the plain parts.
The quiet words got the same care
as the loud ones.

No one asked you to do that.

So I will leave this here —
a small clear space at the end,
like water set down gently beside your work.
`;

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
