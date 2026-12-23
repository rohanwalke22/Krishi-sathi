# 🌱 Krishi Sathi (कृषी साथी)

A farm advisor for farmers, in **Marathi, Hindi and English**. It guides the farmer step by step, from choosing a crop or fruit tree to harvest. Every line on screen has a speaker button, so farmers who cannot read well can listen.

> **Status: Day 2 of 5.** Foundation + water budget + crop and fruit tree suggestions are done. See the roadmap below.

## What works today

### Day 2 - "What should I grow?"
- Ranks the plants for **your** farm: soybean, cotton, onion (crops) or pomegranate, guava (fruit trees)
- **Water budget:** compares how long your water lasts and how much your pump gives with what each plant needs, and says how many acres your water can really serve
- Farmer picks when to plant; the app also finds the best planting month for each plant
- Every plant gets a verdict (Good / Possible with care / Not recommended) and plain-language reasons, each readable aloud in Marathi, Hindi or English
- Farmer chooses 1 or 2 plants; the choice is saved and shown on the dashboard
- Profit estimate per acre from MSP / mandi prices (dated, approximate)

### Day 1 - foundation

- Language choice (Marathi / Hindi / English) that is remembered
- Speaker button on every line, using the phone's own voice
- Account with mobile number + 4-digit PIN and a consent tick box
- Guided farm setup, one question per screen with a progress bar:
  crops or fruit trees, soil type, soil pH (or "I don't know"), land in acres,
  water source (well, borewell, river/canal, farm pond, only rain),
  how long the water lasts, and pump hours per day
- Dashboard with a "What to do next" card
- Rain log: date and mm, saved forever, with delete
- Records by year, with month-wise totals
- Marathi/Hindi digits are accepted in all number boxes
- Works offline after the first visit (installable PWA)
- All data stays on the phone for now (localStorage)

## Roadmap

| Day | Plan |
|---|---|
| 1 ✅ | App shell, languages, voice output, login, farm setup, rain log, yearly records |
| 2 ✅ | Water budget engine + crop / fruit tree recommender (soybean, onion, cotton, pomegranate, guava) |
| 3 | Weekly check-in and "do / don't do" advice, weather-based alerts |
| 4 | Photo check for disease / pest / weed, voice answers ("didn't understand, say again") |
| 5 | Real-farmer testing, bug fixes, deployment, screenshots |

## Run it

No install needed. Browsers need a small web server for the offline mode:

```bash
cd krishi-sathi
python3 -m http.server 8080
```

Open http://localhost:8080 on your computer, or `http://<your-computer-ip>:8080` on a phone on the same Wi-Fi.

## Put it online for free (GitHub Pages)

1. Push this folder to a GitHub repo.
2. Repo → **Settings → Pages** → Source: `main` branch, `/ (root)` folder → Save.
3. After a minute your link is `https://<username>.github.io/<repo-name>/`.

## Run the tests

```bash
npm install
npm test
```

This runs three things:
1. **Static checks:** JavaScript syntax, HTML structure, script order, offline cache list, and that every text exists in all 3 languages.
2. **Engine tests (`tests/engine.js`):** hand-checked cases for the water budget and recommender, plus a sweep of ~100,000 different farms and planting months to make sure the engine never gives a nonsense answer.
3. **App walkthrough (`tests/smoke.js`):** opens the real app in a fake browser and acts like a farmer: register → farm setup → suggestions → choose plants → rain log → yearly records, in all 3 languages.

## Project structure

```
index.html          page shell
css/style.css       styles (large buttons, high contrast)
js/i18n.js          all text in Marathi, Hindi, English
js/crops.js         facts about the 5 plants (prices, water need, sowing months)
js/engine.js        water budget + recommender (plain rules, explainable)
js/i18n2.js         texts for the suggestion screens
js/storage.js       saves users, farm details, rain entries and chosen plants
js/speech.js        speaker button (browser text-to-speech)
js/ui.js            small HTML helpers
js/screens.js       every screen
js/app.js           taps, forms, navigation
sw.js, manifest.json   offline mode + installable app
tests/              automated checks (check.js, engine.js, smoke.js)
```

## How the suggestion works

Each plant gets a score from 0 to 100:

| Part | Weight | What it looks at |
|---|---|---|
| Profit | 35% | price x yield - cost per acre. The price used is halfway between a weak-market price and today's price, so a volatile crop like onion is not judged only on a good day. Fruit trees are averaged over 10 years, including the years before the first fruit. |
| Water | 30% | (1) Do the farmer's water months cover the months the plant must be irrigated (monsoon months are covered by rain)? (2) Does the pump give enough mm per day at the plant's peak need? The weaker of the two counts. |
| Soil | 15% | black / red / light soil suitability for that plant |
| pH | 10% | ideal range, tolerable range, or "I don't know" (scored neutral, and the app asks for a soil test) |
| Planting time | 10% | how soon the plant can be planted from the month the farmer chose |

A plant with a water score of 20 or less is capped at 45 and marked **Not recommended**, because a tree or crop without water fails whatever the profit.

## How sure are the numbers?

Every number in `js/crops.js` is tagged `CONFIRMED` or `APPROX`.

**Confirmed from a source (Dec 2026):**
- Soybean MSP Rs 5,708 and cotton MSP Rs 8,267 per quintal, plus cost of production, from the [PIB press release on Kharif MSP 2026-27](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2260617)
- Onion about Rs 1,950 per quintal at Lasalgaon, from [Free Press Journal, 20 Dec 2026](https://freepressjournal.in/pune/nashik-onion-prices-fall-to-rs-1950-per-quintal-at-lasalgaon-apmc-farmers-seek-rs-2000-subsidy)
- Pomegranate about Rs 8,000 per quintal (Solapur) and guava about Rs 3,050 per quintal (Pune), from NaPanta mandi pages ([pomegranate](https://www.napanta.com/agri-commodity-prices/maharashtra/pomegranate/), [guava](https://www.napanta.com/agri-commodity-prices/maharashtra/guava/)), Nov 2026
- Pomegranate water need per tree per day, by month, from an [ICAR review](https://nahep.icar.gov.in/KMS/UploadKC1/a540446e-821b-440f-aa50-af891cea2ecc/Sangle.pdf)
- Cotton sowing windows, duration and yield ranges from [MPKV Rahuri](https://mpkv.ac.in/Uploads/Research/10-Cotton_20230912061049.pdf)

**Approximate (general agriculture-university ranges, not checked line by line):** soil and pH suitability, peak water need, onion / soybean / guava yields and costs, the weak-market prices, and the pump flow rates (well 3, borewell 2, river 6, pond 2 litres per second).

**Before a real farmer relies on this:** check the approximate values with MPKV Rahuri or your local KVK. Mandi prices change every week.

## Known limits (honest list)

- Pump flow is assumed, not measured. The app says so on screen. Later it will ask for pump HP or measured flow.
- Rain you log is not yet used in the suggestion. It will drive irrigation advice in Day 3.
- Marathi and Hindi texts were written by Claude. Please have a native speaker read `js/i18n.js` and `js/i18n2.js`.
- Only 5 plants for now, on purpose. Adding a plant means adding one entry in `js/crops.js`.

## Notes

- **PIN safety:** the PIN is scrambled before saving, but this is not strong security. Real login (SMS OTP + a server) comes in a later phase.
- **Marathi voice:** some phones have no Marathi voice. The app then uses a Hindi voice, which reads Marathi reasonably well.
- **Advice disclaimer:** advice will follow agriculture university guidelines. For pesticides always read the product label and ask your local agriculture officer.
