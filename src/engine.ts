export type System = "Pythagorean" | "Chaldean";
export const maps = {
  Pythagorean: ["AJS", "BKT", "CLU", "DMV", "ENW", "FOX", "GPY", "HQZ", "IR"],
  Chaldean: ["AIJQY", "BKR", "CGLS", "DMT", "EHNX", "UVW", "OZ", "FP"],
};
export const clean = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
export const validRoman = (s: string) =>
  !!clean(s) &&
  /^[A-Za-z .'’\-]+$/.test(s.normalize("NFKD").replace(/\p{M}/gu, ""));
export function value(c: string, sys: System) {
  return maps[sys].findIndex((s) => s.includes(c)) + 1;
}
export type Calc = { n: number; sum: number; work: string };
export function total(add: number[], sys: System, prefix = ""): Calc {
  const sum = add.reduce((a, b) => a + b, 0);
  let n = sum,
    work = prefix + add.join(" + ") + (add.length > 1 ? " = " + sum : "");
  while (n > 9 && !(sys === "Pythagorean" && [11, 22, 33].includes(n))) {
    const v = String(n).split("").map(Number);
    n = v.reduce((a, b) => a + b, 0);
    work += " → " + v.join(" + ") + " = " + n;
  }
  return { n, work, sum };
}
export function letters(
  s: string,
  sys: System,
  part: "all" | "vowels" | "consonants" = "all",
): Calc {
  const seq = [...clean(s)].filter(
    (c) => part === "all" || /[AEIOU]/.test(c) === (part === "vowels"),
  );
  if (!seq.length) return { n: 0, work: "—", sum: 0 };
  const nums = seq.map((c) => value(c, sys));
  return total(
    nums,
    sys,
    seq.map((c, i) => c + "(" + nums[i] + ")").join(" ") + "  ·  ",
  );
}
export function today(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function validDate(d: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(d) &&
    d >= "0001-01-01" &&
    d <= today() &&
    today(new Date(d + "T12:00:00")) === d
  );
}
const digits = (d: string) => [...d.replaceAll("-", "")].map(Number);
export function cycles(d: string, sys: System, at = today()) {
  const life = total(digits(d), sys);
  const birth = total(digits(d.slice(8)), sys);
  const year = total(digits(d.slice(5) + at.slice(0, 4)), sys);
  const months = Array.from({ length: 12 }, (_, i) =>
    total([year.n, i + 1], sys),
  );
  const month = months[Number(at.slice(5, 7)) - 1];
  const day = total([month.n, Number(at.slice(8))], sys);
  return { life, birth, year, month, day, months };
}
export function report(name: string, d: string, sys: System, at = today()) {
  const expression = letters(name, sys);
  return {
    ...cycles(d, sys, at),
    expression,
    soul: letters(name, sys, "vowels"),
    personality: letters(name, sys, "consonants"),
    name: expression,
  };
}
export function spellings(
  input: string,
  sys: System,
  target: number,
  creative: boolean,
  style: string,
) {
  const s = input.trim(),
    out = new Set<string>();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (!/[a-z]/i.test(c) || c.toLowerCase() === s[i - 1]?.toLowerCase())
      continue;
    if (
      s.length > 1 &&
      !/[a-z]/i.test(s[i + 1] || " ") &&
      !/[a-z]/i.test(s[i - 1] || " ")
    )
      continue;
    const a = s.slice(0, i),
      b = s.slice(i + 1),
      x = c.toLowerCase();
    const variants: string[] = [];
    if (
      /[aeiou]/.test(x) ||
      (style !== "vowels" && (i > 0 || !/[aeiou]/i.test(s[1] || "")))
    )
      variants.push(x + x);
    if (x === b[0]?.toLowerCase()) variants.push("");
    const swaps: Record<string, string[]> = {
      a: ["aa", "ah"],
      i: ["ee", "y"],
      e: ["ey", "ee"],
      o: ["oh"],
      u: ["oo"],
      s: ["sh"],
      v: ["w"],
      k: ["c", "kh"],
      t: ["th"],
      d: ["dh"],
      y: ["i"],
      r: ["rh"],
      w: ["v"],
      p: ["ph"],
      z: ["zh"],
      n: ["nh"],
      g: ["gh"],
      f: ["ph"],
      j: ["jy"],
      l: ["ll"],
    };
    if (creative && (style !== "vowels" || /[aeiou]/.test(x)))
      variants.push(...(swaps[x] || []));
    if (creative && i === s.length - 1 && style !== "vowels")
      variants.push(x + "a", x + "i");
    for (let y of variants) {
      if (!y && !a && b.length === 0) continue;
      if (c === c.toUpperCase())
        y =
          s === s.toUpperCase()
            ? y.toUpperCase()
            : y.slice(0, 1).toUpperCase() + y.slice(1);
      const p =
        !y && !a && c === c.toUpperCase()
          ? b.slice(0, 1).toUpperCase() + b.slice(1)
          : a + y + b;
      if (
        p.toLowerCase() !== s.toLowerCase() &&
        clean(p) &&
        !/(.)\1\1/i.test(p)
      )
        out.add(p);
    }
  }
  const score = (n: string) =>
    Number(letters(n, sys).n === target) * 10 +
    Number(style === "short" && n.length <= s.length) * 4 +
    Number(/([aeiou])\1/i.test(n)) * 0.5 -
    Math.abs(s.length - n.length);
  return [...out].sort((a, b) => score(b) - score(a)).slice(0, 8);
}
export const sectors = [
  "Technology|தொழில்நுட்பம்|Tech",
  "Artificial intelligence|செயற்கை நுண்ணறிவு|AI",
  "Fashion|ஆடைகள்|Fashion",
  "Restaurant|உணவகம்|Unavagam",
  "Food & beverages|உணவு மற்றும் பானங்கள்|Saapadu",
  "Logistics|சரக்குப் போக்குவரத்து|Logistics",
  "E-commerce|இணைய வணிகம்|Online kadai",
  "Beauty|அழகு|Azhagu",
  "Jewellery|நகைகள்|Nagaigal",
  "Real estate|நிலம் மற்றும் வீடு|Real estate",
  "Education|கல்வி|Kalvi",
  "Healthcare|சுகாதாரம்|Health",
  "Manufacturing|உற்பத்தி|Urpathi",
  "Agriculture|வேளாண்மை|Vivasayam",
  "Other|மற்றவை|Matra thozhil",
];
const roots = [
  "Pixel Code Circuit Signal",
  "Neural Logic Cortex Insight",
  "Loom Thread Silks Weave",
  "Table Kitchen Hearth Bistro",
  "Harvest Spice Sip Pantry",
  "Route Cargo Fleet Transit",
  "Cart Shop Bazaar Market",
  "Bloom Glow Petal Aura",
  "Gem Gold Pearl Jewel",
  "Home Nest Estate Arch",
  "Learn Academy Mind School",
  "Care Wellness Vital Clinic",
  "Forge Works Craft Tools",
  "Farm Seed Soil Grove",
  "Studio House Works Collective",
];
const tamilRoots = [
  "நுட்பம்",
  "அறிவு",
  "நூல்",
  "விருந்து",
  "சுவை",
  "வழி",
  "கடை",
  "அழகு",
  "மணி",
  "இல்லம்",
  "கல்வி",
  "நலம்",
  "தொழில்",
  "வயல்",
  "கலை",
];
const romanRoots = [
  "Nutpam",
  "Arivu",
  "Nool",
  "Virundhu",
  "Suvai",
  "Vazhi",
  "Kadai",
  "Azhagu",
  "Mani",
  "Illam",
  "Kalvi",
  "Nalam",
  "Thozhil",
  "Vayal",
  "Kalai",
];
const bank = [
  "Nova Orbit Luma Nexa Axis Prism Neon Flux Halo Zeno Mode Echo",
  "Heritage Crown Manor Guild Oak Cedar Union Anchor Noble Royal Willow Origin",
  "Aurelia Opal Vela Velvet Sable Aurum Ivory Lyra Elara Belle Regal Lumiere",
  "Nio Aro Vale Ula Sia Era Arc Lua Mio Ona Rei Isa",
  "Aura Lotus Zen Sol Om Dharma Sage Spirit Soul Peace Eden Star",
  "Terra Alto Via Sierra Atlas Rio Vista Uno Mondo Marco Delta Vento",
  "Nila Kavi Aadhi Malar Thuli Iniya Aruvi Thenral Oviya Vaanam Mugil Amudhu",
  "Pip Zip Mio Go Jo Ace Joy Gem Max Ray Rio Co",
];
const tamilBank = [
  "நிலா",
  "கவி",
  "ஆதி",
  "மலர்",
  "துளி",
  "இனிய",
  "அருவி",
  "தென்றல்",
  "ஓவியா",
  "வானம்",
  "முகில்",
  "அமுது",
];
const altBank = [
  "Veli Isai Thendral Vaagai Kathir Kayal Vennila Maram Oli Selvam Anbu Azhagi",
  "வெளி இசை தென்றல் வாகை கதிர் கயல் வெண்ணிலா மரம் ஒளி செல்வம் அன்பு அழகி",
];
export type Idea = {
  text: string;
  tamil?: string;
  group?: string;
  meaning?: string;
  sound?: string;
  concept?: string;
};
export function brands(
  sector: number,
  style: number,
  tamil: boolean,
  product: string,
  keyword: string,
  start: string,
  seed: number,
): Idea[] {
  const hash = [...product].reduce(
    (a, c) => (a * 31 + c.charCodeAt(0)) % 1009,
    seed * 13,
  );
  const words = bank[tamil ? 6 : style].split(" "),
    terms = roots[sector].split(" ");
  const alt = altBank[0].split(" "),
    ta = altBank[1].split(" ");
  const key = (keyword || "").trim(),
    letter = clean(start || "").slice(0, 1);
  const main = product
    .split(/[ ,]+/)
    .filter(
      (w) =>
        validRoman(w) &&
        w.length > 2 &&
        !/^(the|and|for|from|with|sell|selling|our|are|make|that|new|online|store|shop)$/i.test(
          w,
        ),
    )[0];
  if (main && !tamil)
    terms.unshift(main.charAt(0).toUpperCase() + main.slice(1));
  const used = new Set<string>();
  return Array.from({ length: 12 }, (_, k) => {
    const i = (k + hash) % 12,
      useAlt = tamil && (i + seed + style) % 3 === 1;
    let lead = useAlt ? alt[i] : words[i],
      native = useAlt ? ta[i] : tamilBank[i];
    let root = tamil
      ? romanRoots[sector]
      : terms[(i + Math.floor(k / 3) + seed) % terms.length];
    let prefix = key && (!letter || key[0].toUpperCase() === letter) ? key : "";
    if (letter && !prefix && tamil) {
      // Retain the traditional Tamil word and add the visitor's chosen Latin initial.
      lead = letter + ". " + lead;
      native = letter + ". " + native;
    } else if (letter && !prefix && !lead.toUpperCase().startsWith(letter)) {
      lead =
        letter +
        [
          "ara",
          "ivo",
          "aya",
          "ina",
          "ira",
          "avi",
          "arae",
          "ila",
          "ani",
          "iya",
          "ori",
          "eva",
        ][i];
      native = "";
    }
    if (prefix) {
      root = lead + " " + root;
      lead = prefix;
      native = prefix + " " + native;
    } else if (key) {
      root = key + " " + root;
      native = native + " " + key;
    }
    let text = lead + " " + root;
    if (used.has(text.toLowerCase())) {
      lead = letter + "ura" + ["a", "i", "o", "u"][k % 4];
      text = lead + " " + root;
    }
    used.add(text.toLowerCase());
    return {
      text,
      tamil: tamil && native ? native + " " + tamilRoots[sector] : undefined,
      concept: lead,
      sound: text.replace(
        /([aeiou])([bcdfghjklmnpqrstvwxyz])(?=[aeiou])/gi,
        "$1·$2",
      ),
    };
  });
}
export const babies: Idea[] = `Nila|நிலா|f|Moon|ni-laa
Malar|மலர்|f|Flower|ma-lar
Kayal|கயல்|f|Fish|ka-yal
Yazhini|யாழினி|f|Yazh, a string instrument|yaa-zhi-ni
Thamarai|தாமரை|f|Lotus|thaa-ma-rai
Vennila|வெண்ணிலா|f|White moon|ven-ni-laa
Iniya|இனியா|f|Sweetness|i-ni-yaa
Thenmozhi|தேன்மொழி|f|Honeyed speech|then-mo-zhi
Oviya|ஓவியா|f|Painting|o-vi-yaa
Aruvi|அருவி|u|Waterfall|a-ru-vi
Anbu|அன்பு|u|Love|an-bu
Kavi|கவி|u|Poet|ka-vi
Isai|இசை|u|Music|i-sai
Oli|ஒளி|u|Light|o-li
Thendral|தென்றல்|u|Breeze|then-dral
Inbaa|இன்பா|u|Joy|in-baa
Tamil|தமிழ்|u|Tamil language|tha-mizh
Kathir|கதிர்|m|Ray of light|ka-thir
Mugil|முகில்|m|Cloud|mu-gil
Kadal|கடல்|m|Sea|ka-dal
Arul|அருள்|m|Grace|a-rul
Selvan|செல்வன்|m|Prosperous one|sel-van
Vetri|வெற்றி|m|Victory|ve-tri
Nilavan|நிலவன்|m|Moon|ni-la-van
Ezhil|எழில்|u|Beauty|e-zhil
Vel|வேல்|m|Spear|vel
Kumaran|குமரன்|m|Young man|ku-ma-ran
Pugazh|புகழ்|u|Fame|pu-gazh
Vaan|வான்|u|Sky|vaan
Magizh|மகிழ்|u|Rejoice|ma-gizh`
  .split("\n")
  .map((row) => {
    const [text, tamil, group, meaning, sound] = row.split("|");
    return { text, tamil, group, meaning, sound };
  });
