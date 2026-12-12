import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The reputation bet: a yeasted ring with a tangzhong-style scalded-flour
// paste for a pillowy crumb that stays soft, fried hot and fast, finished
// in a brown-butter vanilla glaze that sets to a thin crackle.
const title = "Brown-Butter Vanilla Donuts (makes 12)";
const dough =
  "Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g fine salt, 1 tsp nutmeg, 240ml warm milk (40C), 2 eggs, 60g soft butter. Paste: whisk 25g of the flour with 125ml milk, cook to a thick paste (65C), cool.";
const method =
  "Method: mix flour, sugar, yeast, salt, nutmeg, warm milk, eggs and paste; knead 5 min, add butter, knead 6-8 min until smooth and stretchy. Rise covered 60-75 min until doubled. Roll 1.5cm thick, cut 8cm rings with 3cm holes, proof on floured parchment 30-40 min until puffy. Fry in 175C neutral oil, 60-75 seconds per side, until deep golden; drain on a rack 2 min.";
const glaze =
  "Glaze: brown 80g butter until nutty, whisk in 240g icing sugar, 45ml milk, 1 tsp vanilla, pinch of salt. Dip warm donuts, let set 10 min. Eat within 2 hours; the crackle waits for no one.";
const entry = [title, dough, method, glaze].join("\n");

// Structural check: exact gram amounts, a frying temperature with a time
// per side, proofing times, and a glaze — all four or it is not cookable.
if ((entry.match(/\d+g/g) ?? []).length < 8) throw new Error("gate: amounts not exact");
if (!/175C/.test(entry) || !/60-75 seconds per side/.test(entry)) {
  throw new Error("gate: fry temperature/time missing");
}
if (!/Rise covered/.test(entry) || !/proof/.test(entry)) throw new Error("gate: proofing missing");
if (!/^Glaze:/m.test(entry)) throw new Error("gate: no glaze");

// Gate: 1-1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`gate: ${entry.length} chars outside 1-1000`);
}
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
