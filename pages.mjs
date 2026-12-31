import { mkdirSync, writeFileSync, readFileSync, copyFileSync } from "node:fs";
import { tools, guides } from "./src/content.ts";
const html = readFileSync("dist/index.html", "utf8");
const site = new URL(
  process.env.NUMORA_ORIGIN ||
    "http://127.0.0.1:8088",
).origin;
const pages = [
  [
    "",
    "Numerology calculator in Tamil & English",
    "Explore birth numbers, compare spellings, find names and read your daily numerology reflection in Tamil, English and Tanglish.",
  ],
  ...tools,
  [
    "learn",
    "Learn numerology",
    "Learn how birth dates, letter charts and monthly cycles are interpreted.",
  ],
  ...guides,
  ["terms", "Terms"],
  ["privacy", "Privacy"],
  ["contact", "Contact"],
  ["disclaimer", "Disclaimer"],
  ["saved", "Shortlist"],
];
const loc = (s) => site + "/" + (s ? s + "/" : "");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const [slug, title, desc] of pages) {
  const path = "dist/" + (slug ? slug + "/" : "");
  mkdirSync(path, { recursive: true });
  const heading = title.split("|")[0] + " · Numora AI";
  const about = desc?.split("|")[0] || heading + " information";
  const main = loc(slug);
  const tags = [
    '<link rel="canonical" href="' + main + '">',
    ...["en", "ta", "ta-Latn"].map(
      (l) =>
        '<link rel="alternate" hreflang="' +
        l +
        '" href="' +
        main +
        (l === "en" ? "" : "?lang=" + l) +
        '">',
    ),
    '<meta property="og:image" content="' + site + '/horizon.webp">',
    '<meta property="og:title" content="' + escape(heading) + '">',
    '<script type="application/ld+json">' +
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": slug ? "WebPage" : "WebSite",
        url: main,
        name: heading,
        description: about,
        inLanguage: ["en", "ta", "ta-Latn"],
      }) +
      "</script>",
    slug === "saved" ? '<meta name="robots" content="noindex">' : "",
  ].join("\n");
  const out = html
    .replace(/<title>.*?<\/title>/, "<title>" + escape(heading) + "</title>")
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      '<meta name="description" content="' + escape(about) + '">',
    )
    .replace("</head>", tags + "</head>");
  writeFileSync(path + "index.html", out);
}
writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .filter(([s]) => s !== "saved")
      .map(([s]) => "<url><loc>" + loc(s) + "</loc></url>")
      .join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /saved/\nSitemap: " +
    site +
    "/sitemap.xml\n",
);
mkdirSync("dist/licenses", { recursive: true });
for (const p of [
  "@fontsource-variable/dm-sans",
  "@fontsource-variable/noto-sans-tamil",
  "@fontsource/cormorant-garamond",
  "react",
  "react-dom",
  "lucide-react",
  "tailwindcss",
]) {
  try {
    copyFileSync(
      "node_modules/" + p + "/LICENSE",
      "dist/licenses/" + p.split("/").pop() + ".txt",
    );
  } catch {}
}
