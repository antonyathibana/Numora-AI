import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Sparkles,
  Globe2,
  ChevronDown,
  Menu,
  X,
  BriefcaseBusiness,
  BookOpen,
  Plus,
  Send,
  Bookmark,
  Mail,
  Copy,
  Check,
  MessageCircle,
  Trash2,
  Sun,
} from "lucide-react";
import {
  t,
  lang,
  languages,
  codes,
  setLang,
  tools,
  disclaimer,
  faq,
  guides,
  theme,
  reflect,
  question,
  labels,
} from "./content";
import { Wheel, Art, Star } from "./art";
import { maps, letters, validRoman, type System } from "./engine";
import { Calculator, type Facts, type Saved, Compare, Ad } from "./tools";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/noto-sans-tamil";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "./style.css";

const home = "Home|முகப்பு|Home",
  learn = "Learn|கற்றல்|Kathukkonga",
  tn = "Tools|கருவிகள்|Karuvigal",
  ask = "Ask Numora|கேளுங்கள்|Numora Kitta Kelunga";
const privacy = ["privacy", "Privacy|தனியுரிமை|Privacy"],
  terms = ["terms", "Terms|விதிமுறைகள்|Terms"],
  legal = ["disclaimer", "Disclaimer|பொறுப்புத் துறப்பு|Disclaimer"],
  contact = ["contact", "Contact|தொடர்பு|Thodarbu"];
const docs = [privacy, terms, legal, contact];
const calc = "Discover My Numbers|என் எண்களைக் காண்க|En Engalai Paarunga";
const biz = "Find a Business Name|தொழில் பெயரைத் தேடுக|Business Peyar Thedunga";
const readRoute = () =>
  location.pathname.split("/").filter(Boolean).pop() || "";
const getLang = () =>
  Math.max(
    0,
    codes.indexOf(new URLSearchParams(location.search).get("lang") || "en"),
  );
function url(route: string) {
  return (
    "/" + (route ? route + "/" : "") + (lang ? "?lang=" + codes[lang] : "")
  );
}
function Link({
  to,
  children,
  className = "",
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      className={className}
      href={url(to)}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
let navigate: (r: string) => void;
function Logo() {
  return (
    <Link to="" className="logo">
      <img src="/mark.svg" alt="" />
      Numora <span>AI</span>
    </Link>
  );
}
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="section-title">
      <span />
      <Star />
      {children}
      <Star />
      <span />
    </h2>
  );
}
function Faq() {
  return (
    <section className="section narrow">
      <Heading>
        {t("Common questions|பொதுவான கேள்விகள்|Pothuvaana Kelvigal")}
      </Heading>
      {faq.map(([q, a]) => (
        <details className="faq" key={q}>
          <summary>
            {t(q)}
            <Plus size={19} />
          </summary>
          <p>{t(a)}</p>
        </details>
      ))}
    </section>
  );
}
function Educate() {
  return (
    <section className="guideblock section wrap">
      <Heading>
        {t(
          "How numerology works|எண் கணிதம் இயங்கும் விதம்|Numerology Eppadi Velai Seiyum?",
        )}
      </Heading>
      <div className="guides">
        {guides.map(([slug, title, desc]) => (
          <Link key={slug} to={slug} className="panel">
            <BookOpen size={22} />
            <h3>{t(title)}</h3>
            <p>{t(desc)}</p>
            <b>{t("Read guide|படிக்க|Padikka")}</b>
          </Link>
        ))}
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="scenery"></div>
        <div className="skymark">
          <Wheel />
        </div>
        <div className="wrap intro">
          <div className="eyebrow flex items-center gap-3">
            <Star />
            {t("Personalized numerology|தனிப்பட்ட எண் கணிதம்|Ungal Numerology")}
            <span />
          </div>
          <h1>
            {t("Your numbers|உங்கள் எண்கள்|Unga engal")}
            <br />
            {t("have a |ஒரு கதை |oru kadhai ")}
            <em>{t("story.|சொல்லும்.|sollum.")}</em>
          </h1>
          <p>
            {t(
              "Explore the meaning behind your name and birth date with a personal numerology reading.|உங்கள் பெயரும் பிறந்த தேதியும் சொல்லும் எண் கணிதப் பலன்களை அறியுங்கள்.|Unga peyar, pirandha thethi rendum enna solludhunu oru personal numerology reading moolama paarunga.",
            )}
          </p>
          <div className="actions flex flex-wrap gap-4">
            <Link className="btn primary" to={tools[0][0]}>
              <Sparkles size={19} />
              {t(calc)}
            </Link>
            <Link className="btn outline" to={tools[2][0]}>
              <BriefcaseBusiness size={18} />
              {t(biz)}
            </Link>
          </div>
        </div>
      </section>
      <section className="toolblock wrap" id="tools">
        <Heading>
          {t("Numerology Tools|எண் கணிதக் கருவிகள்|Numerology Karuvigal")}
        </Heading>
        <div className="toolgrid">
          {tools.map(([slug, title, desc], i) => (
            <Link to={slug} key={slug} className={"tile tile" + i}>
              <Art i={i} />
              <h3>{t(title)}</h3>
              <p>{t(desc)}</p>
            </Link>
          ))}
        </div>
      </section>
      <Ad slot="home" />
      <Educate />
      <Faq />
    </>
  );
}
function Guide({ id }: { id: number }) {
  const [s, title, a, b] = guides[id];
  return (
    <article className="article wrap narrow">
      <div className="eyebrow">
        <BookOpen size={19} />
        {t(learn)}
      </div>
      <h1>{t(title)}</h1>
      <p>{t(a)}</p>
      {id === 1 && (
        <div className="panel tablebox">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Pythagorean</th>
                <th>Chaldean</th>
              </tr>
            </thead>
            <tbody>
              {maps.Pythagorean.map((p, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{p.split("").join(" ")}</td>
                  <td>{maps.Chaldean[i]?.split("").join(" ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p>{t(b)}</p>
      <aside>{t(disclaimer)}</aside>
      <Link className="btn primary" to={tools[[0, 1, 5][id]][0]}>
        {t(tools[[0, 1, 5][id]][1])}
      </Link>
      <Ad slot="article" />
    </article>
  );
}
function Info({ id }: { id: number }) {
  const mail = import.meta.env.VITE_CONTACT_EMAIL;
  const [msg, setMsg] = useState(""),
    [copied, copy] = useState(false);
  const content = [
    [
      "Your name, birth date and calculated reading stay in this tab by default. Refresh to clear forms, shortlists and chat. Downloaded reports and messages you share remain wherever you save or send them.|பெயரும் தேதியும் இந்தப் பக்கத்திலேயே இருக்கும். பக்கத்தைப் புதுப்பித்தால் அவை நீங்கும். பகிர்ந்த, சேமித்த தகவல்கள் உங்களிடமே இருக்கும்.|Unga peyar, thethi indha tab-la irukkum. Refresh pannina clear aagum. Downloads, shared details ungakitta irukkum.",
      "The hosting service may process your IP address. Self-hosted installs count page loads by day. Optional AI only runs when configured and explicitly selected. It receives selected numbers and your question with up to two earlier AI questions, or business details you choose to submit. Birth dates and personal name fields stay on this device. Do not send identifying or sensitive details. Parents should operate the baby name tool and keep children’s information private.|இணைய சேவை IP முகவரியைச் செயலாக்கலாம். விருப்ப AI-க்கு கேள்விகள், எண்கள் அல்லது நீங்கள் தேர்ந்தெடுத்த தொழில் விவரங்கள் அனுப்பப்படும். தனிப்பட்ட விவரம் அனுப்பாதீர்கள். குழந்தைப் பெயர் கருவியை பெற்றோர் பயன்படுத்தவும்.|Hosting IP address-ai process pannalaam. Optional AI-ku kelvigal, engal allathu neenga therndha business details pogum. Personal details anuppaadheenga. Baby tool parents use pannunga.",
    ],
    [
      "Use Numora for personal reflection. You are responsible for the information you share and the choices you make. Do not upload private information about others without permission, misuse the service, or rely on readings for medical, financial or legal decisions.|தனிப்பட்ட சிந்தனைக்குப் பயன்படுத்துங்கள். அனுமதி இல்லாமல் பிறர் விவரங்களைப் பகிராதீர்கள். மருத்துவம், நிதி, சட்ட முடிவுகளை இதன் அடிப்படையில் எடுக்காதீர்கள்.|Suyama yosikka use pannunga. Permission illama mattravar details share pannaadheenga. Medical, financial, legal decisions idhai nambi edukkaadheenga.",
      "Name ideas may already be in use. Check trademarks, company registers and domains before committing to a business name.|தொழில் பெயரைத் தேர்ந்தெடுக்கும் முன் வணிக முத்திரை, பதிவு மற்றும் இணைய முகவரியைச் சரிபாருங்கள்.|Business peyar mudivu seiyum mun trademark, registration, domain check pannunga.",
    ],
    [disclaimer, faq[1][1]],
    [
      "Write a note for the person who shared Numora with you. Leave out names and dates of birth.|நுமோராவைப் பகிர்ந்தவருக்கு ஒரு செய்தியை எழுதுங்கள். பெயர், பிறந்த தேதி வேண்டாம்.|Numora share pannavangalukku oru kurippu ezhudhunga. Personal details vendaam.",
    ],
  ][id];
  return (
    <article className="article wrap narrow">
      <h1>{t(docs[id][1])}</h1>
      {content.map((p) => (
        <p key={p}>{t(p)}</p>
      ))}
      {id === 3 && (
        <>
          <label>
            {t("Feedback|கருத்து|Feedback")}
            <textarea
              maxLength={1200}
              rows={5}
              value={msg}
              onChange={(e) => {
                copy(false);
                setMsg(e.target.value);
              }}
            />
          </label>
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              disabled={!msg.trim()}
              className="btn primary"
              onClick={async () => {
                await navigator.clipboard.writeText("Numora AI — " + msg);
                copy(true);
              }}
            >
              {copied ? <Check /> : <Copy />}
              {t(
                copied
                  ? "Copied|நகலெடுக்கப்பட்டது|Copied"
                  : "Copy feedback|கருத்தை நகலெடு|Copy pannunga",
              )}
            </button>
            <a
              className="btn outline"
              href={
                "mailto:" +
                (mail || "") +
                "?subject=Numora%20AI&body=" +
                encodeURIComponent(msg)
              }
            >
              <Mail />
              {t("Open email draft|மின்னஞ்சல் வரைவு|Email draft")}
            </a>
          </div>
        </>
      )}
    </article>
  );
}
type ChatMsg = { me?: boolean; text: string; link?: number; sent?: boolean };
function guided(q: string, f: Facts, last?: number): ChatMsg {
  const r = q.toLowerCase();
  const sys: System = /chalde/.test(r) ? "Chaldean" : f.sys || "Pythagorean";
  const n = Number(r.match(/\b(11|22|33|[1-9])\b/)?.[1]);
  const key = /year|வருட|ஆண்டு|varud/.test(r)
    ? "year"
    : /month|மாத|maadha/.test(r)
      ? "month"
      : /day|நாள்|naal/.test(r)
        ? "day"
        : /soul|உள்/.test(r)
          ? "soul"
          : /personality|ஆளுமை/.test(r)
            ? "personality"
            : /birth|பிறப்பு/.test(r)
              ? "birth"
              : /name|பெயர்|peyar/.test(r)
                ? "name"
                : "life";
  if (/business|brand|thozhil|தொழில்/.test(r))
    return {
      text: t(
        "What do you sell, and what tone should the name convey? Enter both in Business Names to see 12 options. You can compare five of your own there too.|எதை விற்கிறீர்கள்? பெயர் எப்படி இருக்க வேண்டும்? தொழில் பெயர்கள் கருவியில் 12 யோசனைகளைப் பாருங்கள். உங்கள் ஐந்து பெயர்களையும் ஒப்பிடலாம்.|Enna vikkireenga? Enna style venum? Business Names-la 12 ideas paarunga. 5 sondha peyargalaiyum compare pannalaam.",
      ),
      link: 2,
    };
  if (/spelling|correct|maatr|மாற்ற/.test(r))
    return {
      text: t(
        "Enter your preferred spelling and birth date. Start with a minimal change and say each suggestion aloud.|பெயர், பிறந்த தேதியை உள்ளிட்டு சிறு மாற்றங்களை உச்சரித்துப் பாருங்கள்.|Peyar, date pottu chinna maatrangalai solli paarunga.",
      ),
      link: 1,
    };
  if (/compatib|பொருத்த|poruth/.test(r))
    return { text: t(tools[4][2]), link: 4 };
  if (/baby|குழந்தை|kuzhan/.test(r)) return { text: t(tools[3][2]), link: 3 };
  if (r.includes(",") && q.split(",").every((x) => validRoman(x.trim())))
    return {
      text:
        sys +
        "\n" +
        q
          .split(",")
          .slice(0, 5)
          .map((x) => {
            let a = letters(x, sys);
            return x + " · " + a.n + " · " + theme(a.n);
          })
          .join("\n"),
      link: 2,
    };
  if (/predict|death|marriage|future|எதிர்கால/.test(r))
    return { text: t(disclaimer) };
  const val = n || (/more|மேலும்|innum/.test(r) ? last : f[key]);
  if (val && [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33].includes(val))
    return {
      text:
        (n ? t("Number|எண்|En") : t(labels[key])) +
        " · " +
        val +
        " · " +
        theme(val) +
        "\n" +
        reflect(val) +
        " " +
        question(val),
    };

  return {
    text: t(
      "Which number are you curious about? Type a number from 1–9, 11, 22 or 33, or calculate your reading first.|எந்த எண்ணை அறிய விரும்புகிறீர்கள்? 1–9, 11, 22, 33 இல் ஒன்றை உள்ளிடுங்கள் அல்லது உங்கள் பலனை கணக்கிடுங்கள்.|Endha en patri theriya venum? 1–9, 11, 22, 33 type pannunga illa reading paarunga.",
    ),
    link: 0,
  };
}
function Chat({
  close,
  facts,
  messages,
  update,
}: {
  close: () => void;
  facts: Facts;
  messages: ChatMsg[];
  update: (m: ChatMsg[]) => void;
}) {
  const [q, put] = useState(""),
    [busy, wait] = useState(false),
    [useAI, opt] = useState(false);
  const dlg = React.useRef<HTMLDialogElement>(null),
    end = React.useRef<HTMLDivElement>(null);
  const live = (window as any).numoraAI === true;
  useEffect(() => {
    dlg.current?.showModal();
    return () => dlg.current?.close();
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy]);
  async function send(input: string) {
    const value = input.trim();
    if (!value || busy) return;
    const msgs = [...messages, { me: true, text: value, sent: live && useAI }];
    update(msgs);
    put("");
    let answer = guided(
      value,
      facts,
      Number(messages.at(-1)?.text.match(/· (\d+) ·/)?.[1]),
    );
    if (useAI && live) {
      wait(true);
      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: value,
            context: messages
              .filter((m) => m.me && m.sent)
              .slice(-2)
              .map((m) => m.text),
            lang: codes[lang],
            numbers: Object.fromEntries(
              Object.entries(facts).filter(([k, v]) => k !== "sys" && v),
            ),
            system: facts.sys || "Pythagorean",
          }),
          signal: AbortSignal.timeout(26000),
        });
        if (!res.ok) throw Error();
        answer = { text: "AI · " + (await res.json()).answer };
      } catch {
        answer.text =
          t(
            "AI unavailable. Guided reply|AI இல்லை. வழிகாட்டி பதில்|AI illai. Guide reply",
          ) +
          "\n" +
          answer.text;
      } finally {
        wait(false);
      }
    }
    update([...msgs, answer]);
  }
  return (
    <dialog
      ref={dlg}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dlg.current) close();
      }}
      aria-label={t(ask)}
    >
      <div className="chat">
        <div className="flex items-center gap-3">
          <Sparkles className="gold" />
          <h3>{t(ask)}</h3>
          <button aria-label="Close" className="icon ml-auto" onClick={close}>
            <X />
          </button>
        </div>
        <small>
          {useAI && live
            ? t("AI mode|AI பயன்முறை|AI mode")
            : t(
                "Guided replies · Built-in interpretations|வழிகாட்டி · முன் எழுதப்பட்ட விளக்கங்கள்|Guide · Mun ezhudhiya vilakkangal",
              )}
        </small>
        {live && (
          <label className="flex gap-2 my-2">
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => opt(e.target.checked)}
            />
            {t(
              "Send my next questions and numbers to the configured AI. Omit private details.|கேள்வியும் எண்களும் AI-க்கு அனுப்பப்படும். தனி விவரம் வேண்டாம்.|Kelvi, engal AI-ku pogum. Private details vendaam.",
            )}
          </label>
        )}
        <div className="messages" role="log">
          <div className="bubble">
            {t(
              "What would you like to explore? Ask about a number, or type two names separated by a comma.|எதை அறிய விரும்புகிறீர்கள்? ஒரு எண் அல்லது இரு பெயர்களை காற்புள்ளியால் பிரித்து அனுப்புங்கள்.|Edhai pathi theriya venum? Oru en illa rendu names comma pottu anuppunga.",
            )}
          </div>
          {messages.map((m, i) => (
            <div key={i} className={"bubble " + (m.me ? "mine" : "")}>
              {m.text}
              {m.link !== undefined && (
                <Link className="textlink block" to={tools[m.link][0]}>
                  {t(tools[m.link][1])}
                </Link>
              )}
            </div>
          ))}
          {busy && <p>…</p>}
          <div ref={end} />
        </div>
        <div className="chips">
          {[
            "My Life Path|என் வாழ்க்கைப் பாதை|En Life Path",
            "Personal Year|ஆண்டு எண்|Varuda en",
            "Business ideas|தொழில் பெயர்கள்|Business ideas",
          ].map((s) => (
            <button key={s} onClick={() => send(t(s))}>
              {t(s)}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(q);
          }}
        >
          <input
            maxLength={400}
            aria-label={t(ask)}
            value={q}
            onChange={(e) => put(e.target.value)}
            placeholder={t("Ask a question…|கேளுங்கள்…|Kelunga…")}
          />
          <button
            aria-label="Send"
            disabled={busy || !q.trim()}
            className="btn primary"
          >
            <Send size={18} />
          </button>
        </form>
        <button
          className="textlink self-start mt-4 flex gap-2"
          disabled={busy}
          onClick={() => update([])}
        >
          <Trash2 size={16} />
          {t("Clear chat|அரட்டையை அழி|Chat clear pannunga")}
        </button>
      </div>
    </dialog>
  );
}
function App() {
  const [page, go] = useState(readRoute),
    [ln, language] = useState(getLang),
    [menu, open] = useState(""),
    [chat, show] = useState(false);
  const [saved, save] = useState<Saved[]>([]),
    [facts, remember] = useState<Facts>({}),
    [messages, update] = useState<ChatMsg[]>([]);
  setLang(ln);
  const active = tools.findIndex((u) => u[0] === page),
    article = guides.findIndex((u) => u[0] === page),
    doc = docs.findIndex((u) => u[0] === page);
  const title =
    active >= 0
      ? tools[active][1]
      : article >= 0
        ? guides[article][1]
        : doc >= 0
          ? docs[doc][1]
          : page === "saved"
            ? "Shortlist|விருப்பப் பட்டியல்|Shortlist"
            : page === "learn"
              ? learn
              : "Numerology & names|எண் கணிதம்|Numerology";
  const reset = () => {
    show(false);
    open("");
    window.scrollTo(0, 0);
  };
  navigate = (r) => {
    history.pushState(null, "", url(r));
    go(r);
    reset();
  };
  useEffect(() => {
    const back = () => {
      go(readRoute());
      language(getLang());
      reset();
    };
    const elsewhere = (e: Event) => {
      if (!(e.target as Element).closest("header")) open("");
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") open("");
    };
    window.addEventListener("popstate", back);
    document.addEventListener("click", elsewhere);
    document.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("popstate", back);
      document.removeEventListener("click", elsewhere);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    document.title = t(title) + " · Numora AI";
    document
      .querySelector("link[rel=canonical]")
      ?.setAttribute("href", location.origin + url(page));
  }, [ln, page]);
  const toggle = (k: string) => open(menu === k ? "" : k);
  const toolsList = tools.map(([slug, title], i) => (
    <Link className={i === active ? "selected" : ""} to={slug} key={slug}>
      {t(title)}
    </Link>
  ));
  const guideList = guides.map(([slug, title]) => (
    <Link to={slug} key={slug}>
      {t(title)}
    </Link>
  ));
  const nav = (
    <>
      <Link to="" className={page === "" ? "selected" : ""}>
        {t(home)}
      </Link>
      <div className="holder">
        <button
          aria-expanded={menu === "tools"}
          className={active >= 0 && active !== 5 ? "selected" : ""}
          onClick={() => toggle("tools")}
        >
          {t(tn)} <ChevronDown />
        </button>
        {menu === "tools" && <div className="drop">{toolsList}</div>}
      </div>
      <Link className={active === 5 ? "selected" : ""} to={tools[5][0]}>
        {t(tools[5][1])}
      </Link>
      <div className="holder">
        <button
          aria-expanded={menu === "guides"}
          onClick={() => toggle("guides")}
          className={article >= 0 || page === "learn" ? "selected" : ""}
        >
          {t(learn)} <ChevronDown />
        </button>
        {menu === "guides" && (
          <div className="drop wide">
            {guideList}
            <Link to="learn">
              {t("All guides & FAQ|வழிகாட்டிகள்|Ella guides")}
            </Link>
          </div>
        )}
      </div>
    </>
  );
  return (
    <>
      <header>
        <div className="wrap bar flex items-center justify-between">
          <Logo />
          <nav className="desktopnav">{nav}</nav>
          <div className="rightnav flex items-center">
            {saved.length > 0 && (
              <Link to="saved" className="gold flex gap-1 items-center">
                <Bookmark size={17} />
                {saved.length}
              </Link>
            )}
            <div className="holder">
              <button
                className="language"
                aria-expanded={menu === "language"}
                onClick={() => toggle("language")}
              >
                <Globe2 size={17} />
                <span>{languages[ln]}</span>
                <ChevronDown size={14} />
              </button>
              {menu === "language" && (
                <div className="drop languages">
                  {languages.map((l, i) => (
                    <button
                      key={l}
                      onClick={() => {
                        language(i);
                        setLang(i);
                        history.replaceState(null, "", url(page));
                        open("");
                      }}
                    >
                      {l}
                      {ln === i && <Check size={15} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className="ask"
              aria-label={t(ask)}
              onClick={() => {
                open("");
                show(true);
              }}
            >
              <Sparkles size={17} />
              <span>{t(ask)}</span>
            </button>
            <button
              className="mobilebtn icon"
              aria-label="Menu"
              aria-expanded={menu === "mobile"}
              onClick={() => toggle("mobile")}
            >
              {menu === "mobile" ? <X /> : <Menu />}
            </button>
          </div>
          {menu === "mobile" && (
            <div className="drop mobmenu">
              <Link to="">{t(home)}</Link>
              {toolsList}
              <Link to="learn">{t(learn)}</Link>
              <button
                onClick={() => {
                  open("");
                  show(true);
                }}
              >
                {t(ask)}
              </button>
            </div>
          )}
        </div>
      </header>
      <main>
        {page === "" ? (
          <Home />
        ) : active >= 0 ? (
          <Calculator key={page} id={active} {...{ saved, save, remember }} />
        ) : article >= 0 ? (
          <Guide id={article} />
        ) : doc >= 0 ? (
          <Info id={doc} />
        ) : page === "learn" ? (
          <>
            <Educate />
            <Faq />
          </>
        ) : page === "saved" ? (
          <section className="section wrap narrow">
            <h1>{t(title)}</h1>
            <Compare {...{ saved, save }} />
          </section>
        ) : (
          <section className="section narrow">
            <h2>404</h2>
            <Link className="btn primary" to="">
              {t(home)}
            </Link>
          </section>
        )}
      </main>
      <footer>
        <div className="wrap">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <Logo />
            <div className="flex flex-wrap gap-6">
              {docs.map(([s, x]) => (
                <Link key={s} to={s}>
                  {t(x)}
                </Link>
              ))}
            </div>
          </div>
          <p>{t(disclaimer)}</p>
        </div>
      </footer>
      {chat && (
        <Chat close={() => show(false)} {...{ facts, messages, update }} />
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
