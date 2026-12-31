import test from "node:test";
import assert from "node:assert/strict";
import {
  total,
  letters,
  clean,
  cycles,
  report,
  value,
  maps,
  validDate,
  validRoman,
  spellings,
  brands,
  babies,
} from "./src/engine.ts";
const P = "Pythagorean",
  C = "Chaldean";
test("all 26 letters exactly once in each mapping", () => {
  for (const sys of [P, C])
    assert.equal(
      maps[sys].join("").split("").sort().join(""),
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    );
  assert.equal(value("Q", P), 8);
  assert.equal(value("Q", C), 1);
  assert.equal(value("F", C), 8);
});
test("master numbers only in selected tradition", () => {
  for (const k of [11, 22, 33]) {
    assert.equal(total([k], P).n, k);
    assert.equal(total([k], C).n, (k / 11) * 2);
  }
  assert.equal(total([38], P).n, 11);
  assert.equal(total([38], C).n, 2);
});
test("punctuation, accents, initials, transliteration gate", () => {
  assert.equal(clean("Á. R-u’n"), "ARUN");
  assert.equal(letters("A. RUN", P).n, 9);
  assert.equal(letters("Arun", C).sum, 14);
  assert.equal(letters("Arun", C).n, 5);
  assert.ok(!validRoman("நிலா"));
  assert.ok(validRoman("Nila"));
  assert.ok(!validRoman("😊"));
  assert.notEqual(letters("Nila", P).n, letters("Nilaa", P).n);
});
test("life, birth, name, destiny, soul and personality", () => {
  const r = report("Arun", "1996-05-14", P, "2026-12-31");
  assert.deepEqual(
    [
      r.life.sum,
      r.life.n,
      r.birth.n,
      r.expression.n,
      r.soul.n,
      r.personality.n,
      r.name.n,
    ],
    [35, 8, 5, 9, 4, 5, 9],
  );
  const c = report("Arun", "1996-05-14", C);
  assert.deepEqual([c.expression.n, c.soul.n, c.personality.n], [5, 7, 7]);
  assert.equal(letters("Lyn", P, "vowels").n, 0);
  assert.equal(letters("Ae", C, "consonants").n, 0);
});
test("calendar cycles and leap day", () => {
  const r = cycles("1996-05-14", P, "2026-12-31");
  assert.deepEqual(
    [r.year.n, r.month.n, r.day.n, r.months.length],
    [2, 5, 9, 12],
  );
  assert.equal(cycles("2000-01-01", P, "2025-01-01").year.n, 11);
  assert.equal(cycles("2000-01-01", C, "2025-01-01").year.n, 2);
  assert.ok(validDate("2000-02-29"));
  for (const s of ["2021-02-29", "2025-13-01", "9999-12-30", "bad", ""])
    assert.ok(!validDate(s));
});
test("variants preserve original and rank exact matches first", () => {
  const v = spellings("ARUN", P, 8, true, "normal");
  assert.ok(!v.includes("ARUN") && v.includes("ARUUN") && v.includes("ARUNN"));
  assert.equal(letters(v[0], P).n, 8);
  assert.equal(new Set(v).size, v.length);
});
test("business names work without optional inputs and obey filters", () => {
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 8; j++)
      for (const ta of [false, true]) {
        const res = brands(
          i,
          j,
          ta,
          "Freight forwarding",
          undefined,
          undefined,
          0,
        );
        assert.equal(new Set(res.map((n) => n.text)).size, 12);
        for (const idea of res) assert.ok(letters(idea.text, P).n);
      }
  for (const name of brands(5, 1, false, "Courier", "Cargo", "A", 1)) {
    assert.ok(name.text.startsWith("A") && name.text.includes("Cargo"));
  }
});
test("baby name source has both spellings and word associations", () => {
  assert.ok(babies.length >= 30);
  assert.ok(
    babies.every((v) => validRoman(v.text) && v.tamil && v.meaning && v.sound),
  );
});
