import React, { useState, useRef } from "react";
import {
  Check,
  Bookmark,
  ChevronDown,
  Share2,
  Printer,
  RefreshCw,
  LockKeyhole,
  Sparkles,
  Plus,
  Trash2,
  SlidersHorizontal,
  CalendarDays,
} from "lucide-react";
import {
  type Idea,
  type System,
  type Calc,
  clean,
  cycles,
  report,
  letters,
  spellings,
  brands,
  babies,
  sectors,
  validDate,
  validRoman,
  today,
} from "./engine";
import {
  t,
  lang,
  codes,
  theme,
  reflect,
  question,
  labels,
  tools,
  disclaimer,
} from "./content";
import { Art, Wheel } from "./art";
export type Facts = Partial<Record<keyof typeof labels, number>> & {
  sys?: System;
};
export type Saved = { name: string; system: System };
type ListProps = { saved: Saved[]; save: (s: Saved[]) => void };
type Props = ListProps & { id: number; remember: (f: Facts) => void };
type Fields = Record<string, string>;
type Report = ReturnType<typeof report>;
const opt = "Optional|விருப்பம்|Optional";
const methods = ["Pythagorean", "Chaldean"];
const areas = [
  "General life|பொது வாழ்க்கை|Vaazhkai",
  "Career|வேலை|Velai",
  "Business|தொழில்|Thozhil",
  "Love|காதல்|Kaadhal",
  "Family|குடும்பம்|Kudumbam",
];
const styles = [
  "Modern|நவீன|Modern",
  "Traditional|பாரம்பரியம்|Traditional",
  "Luxury|ஆடம்பரம்|Luxury",
  "Minimal|எளிமை|Simple",
  "Spiritual|ஆன்மிகம்|Spiritual",
  "International|சர்வதேசம்|International",
  "Tamil-inspired|தமிழ்ச் சாயல்|Tamil style",
  "Short & catchy|குறுகிய பெயர்|Short & catchy",
];
const titles = [
  "Calculate My Numbers|பலனைக் காண்க|En Engalai Kaanbikkavum",
  "Compare Spellings|ஒப்பிடுக|Compare Pannunga",
  "Generate Names|பெயர்களை உருவாக்கு|Peyargal Uruvaakku",
  "Find Baby Names|பெயர்களைத் தேடுக|Peyargal Thedu",
  "Check Compatibility|பொருத்தம் பார்க்க|Porutham Paarunga",
  "Get Today’s Reading|இன்றைய பலனைக் காண்க|Innaikku Reading Paarunga",
];
const nameLabel = "Full name|முழுப் பெயர்|Muzhu Peyar";
const dob = "Date of birth|பிறந்த தேதி|Pirandha Thethi";
const names =
  "Compare my names|எனது பெயர்களை ஒப்பிடு|En peyargalai compare sei";
const start = "Starting letter|முதல் எழுத்து|Mudhal Ezhuthu";
const systemLabel = "Numerology system|எண் கணித முறை|Numerology murai";
const calculation = "See calculation|கணக்கைப் பார்க்க|Kanakku Paarunga";
function summary(c: Calc) {
  return c.n === 0 ? "—" : c.sum !== c.n ? c.sum + " / " + c.n : String(c.n);
}
export function Ad({ slot }: { slot: string }) {
  // An approved consent manager may opt in after the publisher enables ad units.
  const box = useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const node = box.current;
    if (!node) return;
    const client = import.meta.env.VITE_AD_CLIENT || "";
    const unit = import.meta.env["VITE_AD_" + slot.toUpperCase()] || "";
    if (!/^ca-pub-[0-9]{16}$/.test(client) || !/^[0-9]{6,15}$/.test(unit)) return;
    function show() {
      const app = window as Window & { numoraAdsConsent?: boolean; adsbygoogle?: object[] };
      if (!node || app.numoraAdsConsent !== true || node.childElementCount) return;
      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.display = "block";
      Object.assign(ad.dataset, {adClient:client,adSlot:unit,adFormat:"auto",fullWidthResponsive:"true"});
      node.appendChild(ad);
      (app.adsbygoogle ||= []).push({});
    }
    window.addEventListener("numora-ads-consent", show);
    show();
    return () => {
      window.removeEventListener("numora-ads-consent",show);
      node.replaceChildren();
    };
  }, [slot]);
  return <div className="ad-slot" data-numora-slot={slot} ref={box} aria-label="Advertisement"/>;
}
function Stats({ pairs }: { pairs: [string, Calc][] }) {
  return (
    <div className="stats">
      {pairs.map(([key, c]) => (
        <details key={key}>
          <summary>
            <small>{t(key)}</small>
            <strong>{c.n || "—"}</strong>
            <span>{theme(c.n)}</span>
            <ChevronDown size={15} />
          </summary>
          <div className="work">{c.work}</div>
        </details>
      ))}
    </div>
  );
}
function Actions({ text }: { text: string }) {
  const [state, set] = useState("");
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "Numora AI", text });
      else {
        await navigator.clipboard.writeText(text);
        set("copied");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") set("copy");
    }
  };
  return (
    <div className="actionbar">
      <button className="btn outline" onClick={share}>
        {state === "copied" ? <Check /> : <Share2 />}
        {t(
          state === "copied"
            ? "Copied|நகலெடுத்தது|Copied"
            : "Share summary|பகிர்க|Share",
        )}
      </button>
      <button className="btn outline" onClick={() => window.print()}>
        <Printer />
        {t("Print / PDF|அச்சு / PDF|Print / PDF")}
      </button>
      {state === "copy" && (
        <textarea
          aria-label="Copy summary"
          readOnly
          onFocus={(e) => e.currentTarget.select()}
          value={text}
        />
      )}
    </div>
  );
}
function ExtraReading({
  report,
  sys,
  area,
}: {
  report: Report;
  sys: string;
  area: string;
}) {
  const [reply, setReply] = useState(""),
    [loading, setLoading] = useState(false);
  const ask = async () => {
    const numbers = Object.fromEntries(
      (Object.keys(labels) as (keyof typeof labels)[])
        .filter((k) => !!report[k].n)
        .map((k) => [k, report[k].n]),
    );
    setLoading(true);
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question:
            "Use only the provided numbers and suggest two practical journaling prompts about " +
            area,
          system: sys,
          lang: codes[lang],
          numbers,
        }),
        signal: AbortSignal.timeout(26000),
      });
      if (!r.ok) throw Error();
      setReply("AI · " + (await r.json()).answer);
    } catch {
      setReply(
        t(
          "AI unavailable. Your built-in reading is still available.|AI கிடைக்கவில்லை. வழக்கமான பலனைப் பாருங்கள்.|AI illai. Built-in reading paarunga.",
        ),
      );
    } finally {
      setLoading(false);
    }
  };
  if (!(window as any).numoraAI) return null;
  return (
    <div className="panel mt-5">
      <p>
        {t(
          "Send only the numbers and focus area to the configured AI for extra reflections.|எண்களையும் தேர்ந்தெடுத்த தலைப்பையும் மட்டும் AI-க்கு அனுப்பவும்.|Engalum focus area-vum mattum AI-ku anuppunga.",
        )}
      </p>
      <button className="btn outline mt-4" disabled={loading} onClick={ask}>
        <Sparkles />
        {loading
          ? "…"
          : t("Ask for a reflection|AI விளக்கம் பெறுக|AI vilakkam")}
      </button>
      <p aria-live="polite">{reply}</p>
    </div>
  );
}
function Reading({
  data,
  daily,
  info,
}: {
  data: Report;
  daily: boolean;
  info: Fields;
}) {
  const focus = daily ? data.day : data.life;
  const yearLabel = info.at.slice(0, 4);
  const area = Number(info.area || 0);
  const tips = [
    "Which activity would you like to make time for this week?|இந்த வாரம் எதற்கு நேரம் ஒதுக்க விரும்புகிறீர்கள்?|Indha vaaram edhukku neram kudukkalaam?",
    "Choose one skill to practise and a person to ask for feedback.|ஒரு திறனைப் பயிற்சி செய்து கருத்துக் கேளுங்கள்.|Oru skill practice panni feedback kelunga.",
    "Speak with one potential customer before spending money on an idea.|செலவு செய்யும் முன் ஒரு வாடிக்கையாளரிடம் பேசுங்கள்.|Selavu seiyum mun customer kitta pesunga.",
    "Share something you appreciate without expecting anything back.|எதிர்பார்ப்பின்றி ஒரு பாராட்டைச் சொல்லுங்கள்.|Edhirpaarppu illaama paaraattunga.",
    "Make time for one uninterrupted family conversation.|குடும்பத்துடன் அமைதியாகப் பேச நேரம் ஒதுக்குங்கள்.|Family kooda pesa neram vainga.",
  ];
  const keys: (keyof typeof labels)[] = daily
    ? ["day", "month", "year"]
    : ["life", "birth", "expression", "soul", "personality", "name", "year"];
  const mainTitle = t(daily ? labels.day : labels.life);
  const text =
    "Numora · " +
    mainTitle +
    " " +
    focus.n +
    " · " +
    theme(focus.n) +
    "\n" +
    question(focus.n) +
    "\n" +
    t(disclaimer);
  return (
    <>
      <div className="highlight">
        <Wheel num={focus.n} />
        <div>
          <div className="eyebrow">
            {mainTitle} · {focus.n}
          </div>
          <h2>{theme(focus.n)}</h2>
          <p>{reflect(focus.n)}</p>
          <details>
            <summary>{t(calculation)}</summary>
            <p className="work">{focus.work}</p>
          </details>
        </div>
      </div>
      <p className="hint">
        {t(
          "Select a number to see its calculation.|கணக்கைப் பார்க்க எண்ணைத் தேர்வுசெய்க.|Kanakku paarkka en-ai thodunga.",
        )}
      </p>
      <Stats pairs={keys.map((k) => [labels[k], data[k]])} />
      {daily ? (
        <div className="panel prose">
          <h3>{t("Today’s journal prompt|இன்றைய கேள்வி|Indraiya Kelvi")}</h3>
          <p>{question(focus.n)}</p>
          <p>
            {t(
              "A few honest words are enough. Start with one thing you can do today.|சில உண்மையான வார்த்தைகள் போதும். இன்று செய்யக்கூடிய ஒன்றிலிருந்து தொடங்குங்கள்.|Konjam unmaiya ezhudhunga. Innaikku seiya mudinja onnu podhum.",
            )}
          </p>
          <p>
            {t(labels.month)} · {reflect(data.month.n)}
          </p>
        </div>
      ) : (
        <>
          <small>
            {t(
              "Expression and Name Number both use the full spelling. A dash means no matching letters.|விதி எண்ணும் பெயர் எண்ணும் முழுப் பெயரைப் பயன்படுத்தும். கோடு என்றால் பொருந்தும் எழுத்து இல்லை.|Expression-um Name Number-um full spelling. Dash-na porundhum ezhuthu illai.",
            )}
          </small>
          <div className="panel prose">
            <h3>
              {t(areas[area])} · {theme(data.year.n)}
            </h3>
            <p>
              {reflect(data.year.n)} {t(tips[area])}
            </p>
            <h4>
              {t("Career & strengths|வேலையும் திறனும்|Velai matrum thiramai")} ·{" "}
              {theme(data.expression.n)}
            </h4>
            <p>
              {reflect(data.expression.n)} {question(data.expression.n)}
            </p>
            <h4>
              {t("Relationships|உறவுகள்|Uravugal")} ·{" "}
              {theme(data.soul.n || data.birth.n)}
            </h4>
            <p>
              {reflect(data.soul.n || data.birth.n)}{" "}
              {t(
                "Try asking someone close to you what makes them feel heard.|நெருக்கமானவரிடம் அவர்களைப் புரிந்துகொள்ள என்ன செய்யலாம் எனக் கேளுங்கள்.|Unga nerukkamaanavanga kitta eppadi purinjukkalaamnu kelunga.",
              )}
            </p>
            <h4>{t("Money habits|பணப் பழக்கங்கள்|Panap pazhakkam")}</h4>
            <p>
              {t(
                "Look at your last three purchases. Which one still feels worth it? Use that answer when planning next month’s spending.|கடைசி மூன்று செலவுகளில் எது பயனுள்ளது? அடுத்த மாதத் திட்டத்தில் அதைக் கருதுங்கள்.|Kadaisi moonu selavula edhu payanulladhu? Adutha maadham plan pannumbodhu yosiyunga.",
              )}
            </p>
          </div>
          <h3 className="mt-8">
            {yearLabel} · {t("Monthly themes|மாதக் கருத்துகள்|Maadha themes")}
          </h3>
          <div className="months">
            {data.months.map((m, i) => (
              <details key={i} open={i === Number(info.at.slice(5, 7)) - 1}>
                <summary>
                  {new Date(+yearLabel, i, 1).toLocaleDateString(
                    lang === 1 ? "ta-IN" : "en-GB",
                    { month: "long" },
                  )}{" "}
                  <span>
                    {m.n} · {theme(m.n)}
                  </span>
                  <ChevronDown size={15} />
                </summary>
                <p>{question(m.n)}</p>
                <small>{m.work}</small>
              </details>
            ))}
          </div>
        </>
      )}
      <ExtraReading
        report={data}
        sys={info.sys}
        area={daily ? "daily reflection" : areas[area].split("|")[0]}
      />
      <Actions text={text} />
    </>
  );
}
export function Compare({ saved, save }: ListProps) {
  return (
    <div className="compare panel">
      <h3>
        {t("Compare shortlist|விருப்பப் பட்டியல்|Shortlist compare")} (
        {saved.length})
      </h3>
      {saved.length === 0 ? (
        <p>
          {t(
            "Bookmark a name to compare it here.|பெயர்களைக் குறித்தால் இங்கு ஒப்பிடலாம்.|Bookmark pannina inga compare pannalaam.",
          )}
        </p>
      ) : (
        <>
          <small>
            {t(
              "Only in this tab until refresh.|பக்கத்தைப் புதுப்பிக்கும் வரை மட்டும்.|Refresh varai mattum.",
            )}
          </small>
          {saved.map((r, i) => {
            const c = letters(r.name, r.system);
            return (
              <div className="savedrow" key={i}>
                <div>
                  {r.name}
                  <small className="block">{r.system}</small>
                </div>
                <span>
                  {summary(c)} · {theme(c.n)}
                </span>
                <button
                  className="icon"
                  aria-label={"Remove " + r.name}
                  onClick={() => save(saved.filter((_, j) => j !== i))}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })}
          <button className="textlink" onClick={() => save([])}>
            {t("Clear shortlist|பட்டியலை அழி|Clear pannunga")}
          </button>
        </>
      )}
    </div>
  );
}
function Options({
  info,
  id,
  save,
  saved,
}: { info: Fields; id: number } & ListProps) {
  const sys = info.sys as System,
    isBiz = id === 2,
    isBaby = id === 3;
  const given = info.roman || info.name || "";
  const life = info.date ? cycles(info.date, sys, info.at) : undefined;
  const target = life?.life.n || (given ? letters(given, sys).n : undefined);
  const [seed, shuffle] = useState(0);
  const [style, changeStyle] = useState(+info.style || 0);
  const [filter, setFilter] = useState(0);
  const [custom, addCustom] = useState<Idea[]>([]),
    [aiStatus, aiMessage] = useState("");
  async function brainstorm() {
    aiMessage("…");
    try {
      const request = {
        question:
          "Brainstorm 6 distinct business names using English letters, up to three words each. One per line, no bullets or comments. Category " +
          sectors[+info.sector].split("|")[0] +
          ". Style " +
          styles[style].split("|")[0] +
          ". Products " +
          info.product +
          ". Starting letter " +
          info.start +
          ". Keyword " +
          info.keyword +
          ". " +
          (info.brandlang === "ta" ? "Use Romanised Tamil." : ""),
        numbers: {},
        lang: "en",
        system: sys,
      };
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(26000),
      });
      if (!r.ok) throw Error();
      const raw: string = (await r.json()).answer;
      const rows = [
        ...new Set(
          raw
            .split(/\n/)
            .map((s) => s.replace(/^[-*\d.) ]+/, "").trim())
            .filter(
              (s) =>
                s.length <= 46 &&
                validRoman(s) &&
                s.split(" ").length <= 4 &&
                s.toLowerCase().startsWith(info.start.toLowerCase()) &&
                s.toLowerCase().includes(info.keyword.toLowerCase()),
            ),
        ),
      ];
      if (!rows.length) throw Error();
      addCustom(
        rows.slice(0, 6).map((text) => ({ text, group: "ai", concept: text })),
      );
      setFilter(0);
      aiMessage("");
    } catch {
      aiMessage(
        t(
          "No extra suggestions. Try a different style or use the built-in list.|புதிய பரிந்துரைகள் இல்லை. வேறு பாணியைத் தேர்ந்தெடுக்கவும்.|Vera style try pannunga.",
        ),
      );
    }
  }
  let ideas: Idea[] = [];
  if (isBiz) {
    if (info.mode !== "compare") {
      ideas = brands(
        +info.sector,
        style,
        info.brandlang === "ta",
        info.product,
        info.keyword,
        info.start,
        seed,
      );
      ideas = [...custom, ...ideas];
      if (target)
        ideas.sort(
          (a, b) =>
            Number(letters(b.text, sys).n === target) -
            Number(letters(a.text, sys).n === target),
        );
    }
    for (let i = 0; i < 5; i++)
      if (info["own" + i])
        ideas.unshift({
          text: info["ownLatin" + i] || info["own" + i],
          tamil: info["ownLatin" + i] ? info["own" + i] : undefined,
          group: "own",
        });
  } else if (isBaby)
    ideas = babies.filter(
      (b) =>
        (!info.gender || b.group === info.gender) &&
        (!info.start ||
          b.text.toUpperCase().startsWith(info.start.toUpperCase()) ||
          b.tamil?.startsWith(info.start)) &&
        (!info.meaning ||
          [b.meaning, b.tamil].some((s) =>
            s?.toLowerCase().includes(info.meaning.toLowerCase()),
          )),
    );
  else
    ideas = [
      { text: given, group: "own" },
      ...spellings(
        given,
        sys,
        target!,
        info.changes === "creative",
        info.pref,
      ).map((text) => ({ text })),
    ];
  const shown = ideas.filter(
    (u) => !filter || letters(u.text, sys).n === filter,
  );
  const list = shown.map((u, i) => {
    const c = letters(u.text, sys),
      found = saved.some((x) => x.name === u.text && x.system === sys);
    const book = () =>
      save(
        found
          ? saved.filter((x) => !(x.name === u.text && x.system === sys))
          : [...saved, { name: u.text, system: sys }],
      );
    const short = clean(u.text).length <= 12;
    return (
      <div className="option panel" key={i}>
        <div className="flex items-start gap-3">
          <span className="medal">{c.n}</span>
          <div className="grow min-w-0">
            {u.group === "own" && (
              <small className="gold">
                {t(
                  isBiz
                    ? "Your suggestion|உங்கள் யோசனை|Unga idea"
                    : "Current spelling|தற்போதைய பெயர்|Unga spelling",
                )}
              </small>
            )}
            {u.group === "ai" && <small className="gold">AI</small>}
            <h3>
              {(isBaby || isBiz) && info.brandlang === "ta" && u.tamil
                ? u.tamil
                : u.text}
            </h3>
            {u.tamil && (
              <div>
                {(isBaby || isBiz) && info.brandlang === "ta"
                  ? u.text
                  : u.tamil}
              </div>
            )}
            <small>
              {summary(c)} · {theme(c.n)}
            </small>
          </div>
          <button
            className={"icon bookmark " + (found ? "gold" : "")}
            aria-label={(found ? "Remove " : "Save ") + u.text}
            aria-pressed={found}
            onClick={book}
          >
            <Bookmark size={20} fill={found ? "currentColor" : "none"} />
          </button>
        </div>
        {u.meaning && (
          <p>
            {u.meaning} · {u.sound}
          </p>
        )}
        {target && (
          <p className="match">
            {c.n === target
              ? t(
                  !life
                    ? "Same name number|ஒரே பெயர் எண்|Adhe peyar en"
                    : "Same number as Life Path|வாழ்க்கைப் பாதை எண்ணுடன் ஒன்றுகிறது|Life Path-oda adhe en",
                )
              : theme(c.n) + " + " + theme(target)}
          </p>
        )}
        {isBiz && u.concept && (
          <p>
            {u.concept} · {t(sectors[+info.sector])} · {t(styles[style])}
          </p>
        )}
        <details>
          <summary>
            {t("Meaning & calculation|பொருளும் கணக்கும்|Artham & kanakku")}{" "}
            <ChevronDown size={15} />
          </summary>
          <p>{reflect(c.n)}</p>
          <p className="work">{c.work}</p>
          {isBiz && (
            <>
              <p>
                {t("Brand idea|பெயர் கருத்து|Brand idea")} · {u.text} —{" "}
                {info.product || t(sectors[+info.sector])}.{" "}
                {t("Build your message around|மையக் கருத்து|Theme")} “
                {theme(c.n)}”.
              </p>
              <p>
                {short
                  ? t(
                      "Short enough to say quickly.|சுருக்கமான பெயர்.|Short name.",
                    )
                  : t(
                      "A longer name. Test unaided recall with a customer.|நீளமான பெயர். நினைவில் நிற்கிறதா எனக் கேளுங்கள்.|Long name. Customer-kitta ninaivil nikkudhaanu kelunga.",
                    )}{" "}
                {t(
                  "Ask someone to spell it after hearing it once.|ஒருமுறை கேட்டு எழுதச் சொல்லுங்கள்.|Oru murai kettu ezhudha sollunga.",
                )}
              </p>
              <p>
                {t("Sound guide (approx.)|உச்சரிப்பு உதவி|Ucharippu")} ·{" "}
                {u.sound ||
                  u.text.replace(
                    /([aeiou])([bcdfghjklmnpqrstvwxyz])(?=[aeiou])/gi,
                    "$1·$2",
                  )}
              </p>
              <p>
                {t(
                  "Check domain & trademark|இணைய முகவரி, வணிக முத்திரை சரிபார்க்க|Domain, trademark check pannunga",
                )}{" "}
                · {clean(u.text).toLowerCase()}.in
              </p>
            </>
          )}
        </details>
      </div>
    );
  });
  return (
    <>
      {life && (
        <Stats
          pairs={[
            [labels.life, life.life],
            [labels.birth, life.birth],
            ...(given
              ? [[labels.name, letters(given, sys)] as [string, Calc]]
              : []),
          ]}
        />
      )}
      {!life && given && <Stats pairs={[[labels.name, letters(given, sys)]]} />}
      <p>
        {t(
          isBiz
            ? "Generated names are brainstorming prompts. Check local meanings, trademarks and domain availability independently.|இவை யோசனைகள் மட்டுமே. உள்ளூர் அர்த்தம், வணிக முத்திரை, இணைய முகவரியைச் சரிபார்க்கவும்.|Peyargal ideas mattum. Meaning, trademark, domain thaniyaa check pannunga."
            : isBaby
              ? "Tamil word names with English glosses. Spellings and associations can vary by family.|தமிழ்ச் சொல் பெயர்களும் ஆங்கிலப் பொருளும். குடும்ப வழக்கத்தின்படி மாறலாம்.|Tamil peyargal, English arthangal. Kudumba vazhakkam maaralaam."
              : "A shared number repeats a theme. A different number adds another theme. No spelling is unlucky. Say each option aloud.|ஒரே எண் ஒரு கருத்தை வலியுறுத்தும். வேறு எண் இன்னொரு கருத்தைச் சேர்க்கும். எந்தப் பெயரும் தவறில்லை.|Adhe en adhe theme. Vera en vera theme. Thappaana spelling edhuvum illai.",
        )}
      </p>
      {isBiz && info.mode !== "compare" && (window as any).numoraAI && (
        <div className="panel mt-4">
          <p>
            {t(
              "Optional AI naming sends your business category, product description and naming preferences. Keep this information non-sensitive.|வணிக வகை, சேவை, விருப்பங்கள் மட்டுமே AI-க்கு அனுப்பப்படும். ரகசியத் தகவல் வேண்டாம்.|Category, products, preferences mattum AI-ku anuppuvom. Private details vendaam.",
            )}
          </p>
          <button
            className="btn outline mt-3"
            onClick={brainstorm}
            disabled={aiStatus === "…"}
          >
            {t(
              "Ask AI for more names|மேலும் பெயர்களைக் கேளுங்கள்|AI ideas kelunga",
            )}
          </button>
          <small>{aiStatus}</small>
        </div>
      )}
      <div className="filters">
        {isBiz && info.mode !== "compare" && (
          <>
            <select
              aria-label="Style"
              value={style}
              onChange={(e) => {
                changeStyle(+e.target.value);
                setFilter(0);
                addCustom([]);
                aiMessage("");
              }}
            >
              {styles.map((v, i) => (
                <option key={i} value={i}>
                  {t(v)}
                </option>
              ))}
            </select>
            <button
              className="btn outline"
              onClick={() => {
                shuffle(seed + 1);
                setFilter(0);
              }}
            >
              <RefreshCw />
              {t("New mix|மாற்று|Vera mix")}
            </button>
          </>
        )}
        <select
          aria-label="Number filter"
          value={filter}
          onChange={(e) => setFilter(+e.target.value)}
        >
          <option value="0">
            {t("All numbers|அனைத்து எண்கள்|Ella engal")}
          </option>
          {[...new Set(ideas.map((u) => letters(u.text, sys).n))]
            .sort((a, b) => a - b)
            .map((n) => (
              <option value={n} key={n}>
                {n} · {theme(n)}
              </option>
            ))}
        </select>
      </div>
      {list.length ? (
        <div className="optiongrid">{list}</div>
      ) : (
        <aside>
          {t(
            "No matches in this collection. Edit your inputs to try a broader search.|பொருத்தம் இல்லை. விருப்பங்களை மாற்றி மீண்டும் தேடுங்கள்.|Match illai. Filters maathi paarunga.",
          )}
        </aside>
      )}
      <Compare saved={saved} save={save} />
      <Actions
        text={
          "Numora · " +
          sys +
          "\n" +
          shown.map((u) => u.text + " · " + letters(u.text, sys).n).join("\n") +
          "\n" +
          t(disclaimer)
        }
      />
    </>
  );
}
function Compatibility({ info, a }: { info: Fields; a: Report }) {
  const b = report(
    info.roman2 || info.name2,
    info.date2,
    info.sys as System,
    info.at,
  );
  const prompts = [
    "Plan a shared activity and let each person choose one detail.|ஒரு நிகழ்வைத் திட்டமிட்டு ஆளுக்கு ஒரு தேர்வு செய்யுங்கள்.|Rendu perum oru activity plan pannunga.",
    "Ask what support looks like before offering a solution.|தீர்வு தரும் முன் என்ன உதவி வேண்டும் எனக் கேளுங்கள்.|Solution munnaadi enna help venumnu kelunga.",
    "Agree on responsibilities and how to resolve a disagreement before starting work.|பொறுப்புகளையும் கருத்து வேறுபாடுகளைத் தீர்க்கும் முறையையும் முன்பே பேசுங்கள்.|Velai aarambikkum mun poruppu, karuthu verupaadu pathi pesunga.",
    "Repeat what you heard and ask whether you understood it correctly.|புரிந்ததை மீண்டும் சொல்லிச் சரியா எனக் கேளுங்கள்.|Purinjadhai thirumba solli sariyaanu kelunga.",
  ];
  const topics = [
    "Friendship|நட்பு|Natpu",
    "Relationship|உறவு|Uravu",
    "Business partnership|தொழில் கூட்டணி|Business koottaali",
    "Communication|தொடர்பு|Pechu",
  ];
  return (
    <>
      <div className="optiongrid">
        {[a, b].map((v, i) => (
          <div className="panel" key={i}>
            <h3>{i ? info.name2 : info.name}</h3>
            <Stats
              pairs={[
                [labels.life, v.life],
                [labels.name, v.name],
              ]}
            />
            <p>{reflect(v.life.n)}</p>
          </div>
        ))}
      </div>
      <div className="panel prose">
        <h3>
          {theme(a.life.n)} + {theme(b.life.n)}
        </h3>
        <p>
          {a.life.n === b.life.n
            ? t(
                "Your readings share a theme. What does it mean to each of you?|ஒரே கருத்து உங்களுக்கு என்ன அர்த்தம் தருகிறது?|Ore theme ungalukku enna artham?",
              )
            : t(
                "These themes offer two conversation starters.|பேச்சைத் தொடங்க இரு கேள்விகள்.|Pesuvadharku rendu kelvigal.",
              )}{" "}
          {question(a.life.n)} {a.life.n !== b.life.n && question(b.life.n)}
        </p>
        {topics.map((v, i) => (
          <div key={i}>
            <h4>{t(v)}</h4>
            <p>{t(prompts[i])}</p>
          </div>
        ))}
      </div>
      <Actions
        text={
          "Numora · " +
          theme(a.life.n) +
          " + " +
          theme(b.life.n) +
          "\n" +
          question(a.life.n) +
          "\n" +
          t(disclaimer)
        }
      />
    </>
  );
}

export function Calculator({ id, saved, save, remember }: Props) {
  const isBiz = id === 2,
    isBaby = id === 3,
    daily = id === 5;
  const [values, set] = useState<Fields>({
    keyword: "",
    start: "",
    gender: "",
    meaning: "",
    product: "",
    name: "",
    date: "",
    sys: methods[0],
    sector: "0",
    style: "0",
    brandlang: lang === 1 ? "ta" : "en",
    mode: "generate",
    pref: "normal",
    changes: "minimal",
    area: "0",
  });
  const [info, finish] = useState<Fields | null>(null),
    [error, err] = useState(""),
    [count, inc] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  const compare = isBiz && values.mode === "compare";
  const setField = (key: string, v: string) => {
    set({ ...values, [key]: v });
    err("");
  };
  const bind = (k: string) => ({
    value: values[k] || "",
    name: k,
    onChange: (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) =>
      setField(k, e.target.value),
  });
  const field = (
    k: string,
    title: string,
    placeholder = "",
    required = false,
    length = 70,
  ) => (
    <label>
      {t(title)}
      {!required && <small> · {t(opt)}</small>}
      <input
        type="text"
        placeholder={placeholder}
        required={required}
        maxLength={length}
        {...bind(k)}
      />
    </label>
  );
  const date = (k: string, req = true) => (
    <label>
      {t(dob)}
      {!req && <small> · {t(opt)}</small>}
      <input
        type="date"
        required={req}
        min="0001-01-01"
        max={today()}
        {...bind(k)}
      />
    </label>
  );
  const person = (k: string, r: string, title: string, req: boolean) => {
    const other = values[k]?.trim() && !validRoman(values[k]);
    return (
      <div className="namefield">
        {field(k, title, lang === 1 ? "எ.கா. நிலா" : "e.g. Nila", req)}
        {other && (
          <>
            {field(
              r,
              "Confirm spelling in English letters|ஆங்கில எழுத்துகளில் உறுதிசெய்க|English spelling confirm pannunga",
              "Nila",
              true,
            )}
            <small>
              {t(
                "Only this spelling is counted. Include initials if you use them.|இந்த ஆங்கிலப் பெயரை மட்டுமே கணக்கிடுவோம். முதலெழுத்தையும் சேர்க்கலாம்.|Indha spelling mattum use pannuvom. Initial-um serkkalaam.",
              )}
            </small>
          </>
        )}
      </div>
    );
  };
  const select = (
    k: string,
    title: string,
    list: string[],
    vals?: string[],
  ) => (
    <label>
      {t(title)}
      <select {...bind(k)}>
        {list.map((v, i) => (
          <option key={v} value={vals ? vals[i] : i}>
            {t(v)}
          </option>
        ))}
      </select>
    </label>
  );
  const segment = (k: string, a: string[], vals: string[]) => (
    <div className="segment">
      {a.map((s, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={values[k] === vals[i]}
          onClick={() => setField(k, vals[i])}
        >
          {t(s)}
        </button>
      ))}
    </div>
  );
  const numSys = (
    <fieldset>
      <legend>{t(systemLabel)}</legend>
      {segment("sys", methods, methods)}
    </fieldset>
  );
  function submit(e: React.FormEvent) {
    e.preventDefault();
    let v: Fields = { ...values, at: today() };
    for (const k of Object.keys(v)) v[k] = v[k].trim();
    const invalid = (s: string) => err(t(s));
    if (compare) {
      v.product = "";
      v.name = "";
      v.date = "";
      v.roman = "";
    }
    if (isBiz && !compare && !v.product)
      return invalid(
        "Describe your product or service.|பொருள் அல்லது சேவையை விவரிக்கவும்.|Product pathi sollunga.",
      );
    for (const k of ["date", "date2"])
      if (v[k] && !validDate(v[k]))
        return invalid(
          "Enter a valid birth date.|சரியான தேதி தேவை.|Sariyaana thethi venum.",
        );
    if (
      ([0, 1, 4].includes(id) && !v.name) ||
      (id === 4 && !v.name2) ||
      (compare && !v.own0)
    )
      return invalid("Enter a name.|பெயரை உள்ளிடவும்.|Peyar kudunga.");
    for (const [k, r] of [
      ["name", "roman"],
      ["name2", "roman2"],
      ...Array.from({ length: 5 }, (_, i) => ["own" + i, "ownLatin" + i]),
    ]) {
      if (!v[k] || validRoman(v[k])) v[r] = "";
      else if (!/^[\p{L}\p{M} .'’\-]+$/u.test(v[k]) || !validRoman(v[r] || ""))
        return invalid(
          "Use letters for names and confirm a Latin spelling. Omit digits and symbols.|பெயரில் எழுத்துகளை மட்டும் உள்ளிட்டு ஆங்கில எழுத்தை உறுதிசெய்க.|Letters mattum use panni English spelling confirm pannunga.",
        );
    }
    if (
      isBiz &&
      !compare &&
      ((v.start && !/^[a-z]$/i.test(v.start)) ||
        (v.keyword && !validRoman(v.keyword)))
    )
      return invalid(
        "Use English letters for the starting letter and keywords.|முதல் எழுத்துக்கும் முக்கியச் சொற்களுக்கும் ஆங்கில எழுத்தைப் பயன்படுத்துங்கள்.|Starting letter, keywords English-la venum.",
      );
    if (v.date || v.name) {
      let f: Facts = { sys: v.sys as System };
      const r = report(v.roman || v.name || "", v.date || v.at, f.sys!, v.at);
      for (const k of Object.keys(labels) as (keyof typeof labels)[])
        if (
          (["name", "expression", "soul", "personality"].includes(k)
            ? v.name
            : v.date) &&
          r[k].n
        )
          f[k] = r[k].n;
      remember(f);
    }
    finish(v);
    window.scrollTo(0, 0);
  }
  const r = info
    ? report(
        info.roman || info.name || "",
        info.date || info.at,
        info.sys as System,
        info.at,
      )
    : null;
  const businessLanguage = select(
    "brandlang",
    isBaby
      ? "Display first|முதலில் காட்ட|Mudhalil kaatta"
      : "Name language|பெயர் மொழி|Peyar mozhi",
    ["English", "தமிழ்"],
    ["en", "ta"],
  );
  return (
    <div className={"toolpage tile" + id} ref={root}>
      <div className={"wrap " + (info ? "result" : "entry")}>
        <div className="tooltop">
          <Art i={id} />
          <h1>{t(tools[id][1])}</h1>
          <p>
            {info
              ? (info.name ? info.name + " · " : "") +
                info.sys +
                " · " +
                t(
                  "Built-in interpretation|முன் எழுதப்பட்ட விளக்கம்|Built-in vilakkam",
                )
              : t(tools[id][2])}
          </p>
          {daily && (
            <div className="flex justify-center items-center gap-2 mt-4 gold">
              <CalendarDays size={18} />
              {new Date().toLocaleDateString(lang === 1 ? "ta-IN" : "en-GB", {
                dateStyle: "long",
              })}
            </div>
          )}
        </div>
        {!info ? (
          <form onSubmit={submit} className="form panel" autoComplete="off">
            {isBiz &&
              segment(
                "mode",
                ["Generate names|பெயர் உருவாக்கு|Peyar uruvaakku", names],
                ["generate", "compare"],
              )}
            {!compare && (
              <>
                {id === 4 && (
                  <h3>{t("First person|முதல் நபர்|Mudhal nabar")}</h3>
                )}
                {!isBaby &&
                  !daily &&
                  !isBiz &&
                  person("name", "roman", nameLabel, true)}
                {!isBiz && date("date", !isBaby)}
                {id === 4 && (
                  <>
                    <h3>{t("Second person|இரண்டாம் நபர்|Irandaam nabar")}</h3>
                    {person("name2", "roman2", nameLabel, true)}
                    {date("date2")}
                  </>
                )}
                {id === 0 && select("area", "Focus area|ஆர்வம்|Focus", areas)}
                {id === 1 && (
                  <>
                    {select(
                      "pref",
                      "Spelling preference|எழுத்து விருப்பம்|Spelling viruppam",
                      [
                        "Similar spellings|ஒத்த எழுத்துகள்|Similar spelling",
                        "Vowel changes first|உயிரெழுத்து மாற்றம்|Vowels mudhalil",
                        "Prefer short names|சிறிய பெயர்|Short name",
                      ],
                      ["normal", "vowels", "short"],
                    )}
                    {segment(
                      "changes",
                      [
                        "Minimal changes|சிறு மாற்றம்|Siriya maatram",
                        "Creative changes|புதிய மாற்றம்|Pudhu maatram",
                      ],
                      ["minimal", "creative"],
                    )}
                  </>
                )}
                {(isBiz || isBaby) && (
                  <>
                    {isBiz ? (
                      <>
                        {select(
                          "sector",
                          "Business category|தொழில் வகை|Thozhil vagai",
                          sectors,
                        )}
                        {field(
                          "product",
                          "Products or services|பொருள் அல்லது சேவை|Product allathu service",
                          "e.g. Handmade cotton sarees",
                          true,
                          100,
                        )}
                        {select(
                          "style",
                          "Brand personality|பெயரின் பாணி|Brand style",
                          styles,
                        )}
                      </>
                    ) : (
                      select(
                        "gender",
                        "Name preference|பெயர் விருப்பம்|Peyar viruppam",
                        [
                          "Any|அனைத்தும்|Edhuvum",
                          "Girl|பெண்|Penn",
                          "Boy|ஆண்|Aan",
                          "Gender-neutral|பாலினப் பொதுப் பெயர்|Podhu peyar",
                        ],
                        ["", "f", "m", "u"],
                      )
                    )}
                    <div className="dual">
                      {businessLanguage}
                      {field("start", start, isBiz ? "A" : "A / அ", false, 1)}
                    </div>
                    {isBaby ? (
                      field(
                        "meaning",
                        "Meaning or Tamil word|பொருள் அல்லது தமிழ்ச் சொல்|Artham allathu Tamil sol",
                        "Moon / நிலா",
                        false,
                        32,
                      )
                    ) : (
                      <>
                        {field(
                          "keyword",
                          "Keyword in English letters|முக்கியச் சொல் (ஆங்கில எழுத்தில்)|Keyword English-la",
                          "Kovai",
                          false,
                          22,
                        )}
                        <details className="extra">
                          <summary>
                            {t(
                              "Founder details (optional)|நிறுவனர் விவரம் (விருப்பம்)|Founder details (optional)",
                            )}{" "}
                            <Plus size={17} />
                          </summary>
                          {person(
                            "name",
                            "roman",
                            "Founder name|நிறுவனர் பெயர்|Founder peyar",
                            false,
                          )}
                          {date("date", false)}
                        </details>
                      </>
                    )}
                  </>
                )}
              </>
            )}
            {isBiz && (
              <div className="own">
                {Array.from({ length: count }, (_, i) => (
                  <div key={i}>
                    {person(
                      "own" + i,
                      "ownLatin" + i,
                      t(
                        "Your business name|உங்கள் தொழில் பெயர்|Unga business peyar",
                      ) +
                        " " +
                        (i + 1),
                      compare && i === 0,
                    )}
                  </div>
                ))}
                {count < 5 && (
                  <button
                    type="button"
                    className="textlink flex gap-1 items-center"
                    onClick={() => inc(count + 1)}
                  >
                    <Plus size={17} />
                    {t("Add another name|மற்றொரு பெயர்|Innoru peyar")}
                  </button>
                )}
              </div>
            )}
            {numSys}
            {error && <div role="alert">{error}</div>}
            <button className="btn primary">
              <Sparkles size={18} />
              {t(
                compare
                  ? "Show comparison|ஒப்பீட்டைக் காண்க|Oppidu"
                  : titles[id],
              )}
            </button>
            <div className="hint flex gap-2 justify-center items-center">
              <LockKeyhole size={14} />
              {t(
                "Calculated privately in this browser|இங்கேயே தனிப்பட்ட கணக்கீடு|Indha browser-la mattum kanakku",
              )}
            </div>
          </form>
        ) : (
          <div className="report">
            <button
              className="textlink flex mx-auto items-center gap-2 edit"
              onClick={() => {
                finish(null);
                window.scrollTo(0, 0);
              }}
            >
              <SlidersHorizontal size={16} />
              {t("Edit details|விவரங்களை மாற்று|Details maathu")}
            </button>
            {[0, 5].includes(id) ? (
              <Reading info={info} daily={daily} data={r!} />
            ) : id === 4 ? (
              <Compatibility info={info} a={r!} />
            ) : (
              <Options {...{ info, id, save, saved }} />
            )}
            <Ad slot="results" />
          </div>
        )}
        <p className="disclaim">{t(disclaimer)}</p>
      </div>
    </div>
  );
}
