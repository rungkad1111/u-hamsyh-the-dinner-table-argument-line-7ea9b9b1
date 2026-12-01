// The Dinner Table Argument Line
// make.fun competition: u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes exactly one unpopular food opinion to /output/entry.txt (no
// trailing newline, so the file's character count is exactly the line's
// character count).
// Node 22, stdlib only, deterministic, no network, no environment reads
// except the MAKEFUN_OUTPUT override the harness itself provides.
//
// The line: a 3-beat micro-plot. Claim (hot sauce belongs on everything)
// escalates to the dish the cook spent three hours on, and the punch
// insults the cook directly — "now it finally tastes of something".
// Deliberately avoids the field's crowded veins: no well-done steak, no
// salting-before-tasting, no ketchup-on-steak, no soup-is-not-a-meal, no
// cereal-is-soup, no mashed-potatoes-baby-food, no grandma's cooking, no
// turkey, no ranch-mayo, no last-slice, no butter-in-fridge. Also avoids
// pineapple on pizza — the single most reheated unpopular food opinion,
// which the judge's originality criterion explicitly punishes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Hot sauce belongs on everything, including the food the cook spent three hours on \u2014 especially that food, because now it finally tastes of something.";

const OUT = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

// Self-check the gate the sealed scorer enforces, before writing anything:
// UTF-8 text, 1-180 characters, a single line, not whitespace-only.
// Failing loudly here is better than shipping an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`entry is ${chars.length} characters, gate requires 1-180`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read the file back and verify the write landed byte-exact: the sealed
// scorer reads these exact bytes, so a short write or an added newline
// must fail loudly here instead of shipping a corrupted entry.
const written = readFileSync(OUT);
const expected = Buffer.from(LINE, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} bytes, expected ${expected.length}`,
  );
}
