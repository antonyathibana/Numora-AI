# Numora AI

A free numerology and name comparison website for English, தமிழ் and Tanglish. Its interpretations are for entertainment and reflection. The calculators never assess a spelling as wrong or promise a particular future.

## Run the packaged copy on your Mac

Extract the ZIP. Open Terminal in the extracted Numora folder and run the following with Python 3 installed.

```bash
bash START.sh
```

Open http://127.0.0.1:8088/ and press Control+C in Terminal to stop. This mode serves only the prebuilt dist folder and makes no model calls. Do not expose the development server to the internet. Avoid opening index.html directly from Finder because the modules use web paths.

## Run on STARK SERVER

Download the ZIP into Downloads on the Mac. The following example uses the last known LAN address of STARK SERVER. If your router changes that address, use the new address. This installs into a new directory and stops if that directory already exists.

```bash
cd ~/Downloads
scp Numora-STARK.zip antony@192.168.1.6:~/
ssh -L 8088:127.0.0.1:8088 antony@192.168.1.6
```

In the connected Linux Terminal run the following.

```bash
cd ~
mkdir numora-release && cd numora-release && python3 -m zipfile -e ../Numora-STARK.zip . && cd Numora && bash START.sh
```

Leave that window open. Visit http://127.0.0.1:8088/ in Safari or Chrome on the Mac. Your SSH connection keeps access private. Later you can start the same installation again.

```bash
cd ~/numora-release/Numora
bash START.sh
```

## How the pieces fit together

- React and TypeScript render the forms, guides, reports, chat and name comparison. Tailwind and local CSS handle responsive layout. All fonts and the landscape are bundled.
- src/engine.ts owns all number calculations and spelling, baby name and business name rules. src/content.ts holds three-language text, interpretive themes and educational guides.
- src/tools.tsx contains the forms, validation, results, shortlist and optional model controls. src/main.tsx owns routing, session context, guided chat and language changes. src/art.tsx draws the charts.
- A static deployment serves dist directly. The provided public/runtime.js leaves model calls disabled. The guided assistant can interpret numbers, retrieve current reading values, suggest a relevant tool and compare comma-separated names. It does not pretend to be a language model.
- The optional Python service serves the same dist and replaces /runtime.js with a feature flag. It accepts small JSON requests, enforces quotas, routes them to a configured model and returns plain text. A failed connection leaves the local readings available.
- SQLite stores daily aggregate counters and keyed, temporary quota buckets. It has no user account, profile, name, date or chat table. The anonymous key changes each process restart. The daily global limit survives restarts. See server/schema.sql. Model requests count against the limit even when a provider fails. The process only caches predefined prompts and their numerical context.
- The browser keeps the current form, shortlist and guided messages in memory. Refresh to clear them. The share action shares a text summary or copies one. Name-list summaries include the displayed spellings. The full report can contain sensitive information. Save or share it only with permission.

## Enable the Python API on Linux

Use Python 3.11 or 3.12 with venv. Linux Mint 22 may need the python3-venv package. Run these from the extracted Numora directory. The first dependency installation needs internet access.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r server/requirements.txt
cp -n server/.env.example .env
chmod 600 .env
bash START.sh --api
```

This mode works without a key. For optional generative AI, edit .env and restart. Set NUMORA_AI_URL to the full OpenAI-compatible chat completions endpoint and NUMORA_AI_MODEL to the served model ID. Use NUMORA_AI_KEY only when the provider requires it. Keep provider secrets out of VITE variables. Use HTTPS for remote providers. No cloud provider is chosen for you. Third-party models may charge per request and process the questions you send.

If your Mac already runs a local compatible model on 127.0.0.1 port 8080, use the following Mac command instead of the simpler SSH command above, then launch the Python API on Linux.

```bash
ssh -o ExitOnForwardFailure=yes -L 8088:127.0.0.1:8088 -R 127.0.0.1:18080:127.0.0.1:8080 antony@192.168.1.6
```

Set NUMORA_AI_URL to http://127.0.0.1:18080/v1/chat/completions and use the model's actual ID. Keep the Mac awake and the tunnel open for inference. No model is bundled. The server needs no GPU. The reverse tunnel makes the model accessible on the server's loopback interface, so use it only on a trusted machine.

### Endpoints

| Method and route | Purpose |
| --- | --- |
| GET /api/health | Returns service state and whether a model was configured. It does not contact the model. |
| GET /runtime.js | Enables optional AI controls only with a configured endpoint and model. |
| POST /api/ask | Accepts question, lang, system, numbers and up to two earlier context questions. Returns answer. |
| GET / and page folders | Serves the static UI, guides, sitemap, robots rules and bundled fonts. |

Example request for an enabled endpoint. The browser has already computed the Life Path.

```json
{"question":"My Life Path","lang":"en","system":"Pythagorean","numbers":{"life":8},"context":[]}
```

The default daily limits are 10 calls per client and 100 globally, reset at midnight UTC. Configure both through the environment. Use one server worker and limit upstream spending separately. The endpoint returns 422 for invalid input, 429 for quota exhaustion, 502 for unavailable models and 503 when disabled. Treat all generated text as untrusted. There is no shell, file tool or function execution in this integration.

## Calculation conventions

The Life Path adds all birth-date digits. Birth Number uses the day. Expression and Name Number both use all letters in the provided spelling. Soul Urge counts A, E, I, O, U. Personality counts the remaining letters, including Y. No applicable letters yields a dash. Spaces and punctuation are ignored. Initials count. Confirm the English spelling for non-Latin inputs. Curated Tamil word names show their accompanying Latin spelling.

Pythagorean mapping by group from 1 to 9 is AJS, BKT, CLU, DMV, ENW, FOX, GPY, HQZ, IR. Reduction retains 11, 22 and 33. Chaldean groups 1 to 8 are AIJQY, BKR, CGLS, DMT, EHNX, UVW, OZ, FP. Chaldean shows compound totals and reduces to one digit. This site uses the same vowel and consonant categories on both tables as a display convention. Traditions differ.

Calendar years change on January 1 in the browser's local calendar. Personal Year uses birth month and day digits plus this year's digits. Personal Month adds the calendar month to the reduced year. Personal Day adds the day to the reduced month. No numerical result is a probability.

Business suggestions combine sector terms with style-specific words, optional keyword, starting letter and product cue. A repeated Life Path number is highlighted when supplied. Tamil names may show Latin brand initials or English keywords as entered. Baby names come from a finite Tamil word list with English glosses. Validate meanings, pronunciation, appeal and rights independently before adopting any name.

## Edit and test

Use a modern computer such as the MacBook M2 to build. Node.js 24 and npm are recommended. The release already includes dist, so the Pentium machine can skip this section.

```bash
npm ci
npm run check
npm test
npm run dev
```

Build a production bundle and run the Python API tests from the project root.

```bash
npm run build
.venv/bin/python -m unittest -v server.test_api
```

To deploy under a new domain, export NUMORA_ORIGIN with your full HTTPS origin before building. The standalone package defaults to a local development origin. The build creates folder indexes, per-page metadata, language alternates, robots.txt and sitemap.xml. Static hosting should serve directory indexes at the domain root. The API is optional. When using FastAPI, put it behind a production HTTPS proxy, set trusted forwarding only for your actual proxy, limit body sizes and request rates at the edge, disable debug logging and keep .env and SQLite outside the public directory.

## Before a public launch

1. Set a real public inbox with VITE_CONTACT_EMAIL and rebuild. Without it, Contact opens an email draft with the recipient blank. Review the terms, translations, child privacy, notice and consent arrangements with local advisers, including applicable Indian data protection requirements.
2. Confirm name, trademark and domain availability. Add a reliable host, HTTPS, monitoring and backups. Avoid exposing your home router to public web traffic.
3. No advertising account, tracking SDK or billing key is included. Ad containers stay hidden by default. After network approval and privacy review, supply VITE_AD_CLIENT, VITE_AD_HOME, VITE_AD_ARTICLE and optionally VITE_AD_RESULTS at build time. Each unit takes its numeric slot ID. Integrate the approved network loader through a compliant consent manager. On valid consent, that integration must set window.numoraAdsConsent to true and dispatch the numora-ads-consent event. Handle withdrawal by blocking the loader and reloading the page. Do not send personal or child information to advertisers. Prefer ads on general educational pages and leave private results free of third-party scripts. Adjust your hosting content security policy only for approved origins.
4. For aggregated traffic counts with FastAPI, query the counters table grouped by day and event. HTML loads count full requests rather than visitors or navigation within a tab. No third-party analytics run by default.

The server tests use controlled model responses. Validate your actual provider, moderation, consent flow and advertisements separately before turning them on for visitors.

# Numora-AI
