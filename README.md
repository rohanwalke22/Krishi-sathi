# 🌱 Krishi Sathi (कृषी साथी)

A farm advisor for farmers, in **Marathi, Hindi and English**. It guides the farmer step by step, from choosing a crop or fruit tree to harvest. Every line on screen has a speaker button, so farmers who cannot read well can listen.

> **Status: Day 5 of 5, plus the optional AI photo check.** Everything that can be built and tested without farmers is done: farm setup, suggestions, weekly check-in, voice answers, photo check and an admin list. What is left is testing with real farmers (see [TESTING.md](TESTING.md)) and fixing what they find.

## Screenshots

English, Marathi and Hindi (demo farmer, not a real person). Left to right: home, a check-in question, the weekly advice, the photo check advice.

![English](docs/screenshots/overview-en.png)
![Marathi](docs/screenshots/overview-mr.png)
![Hindi](docs/screenshots/overview-hi.png)

More: welcome screen, suggestions, a photo-check question, the admin list.

![More screens](docs/screenshots/overview-more.png)

## What works today

### Optional: AI photo check (Gemini + Cloudflare Worker)
- Off by default. It turns on when `aiUrl` in `js/config.js` is set to your Worker address. Setup steps: [AI-SETUP.md](AI-SETUP.md).
- The farmer taps **Ask the AI**, agrees once (the screen says Google may use the photo and a person may see it), and gets the problem name, how sure the AI is, urgency, and do / don't lines, all readable aloud.
- The phone shrinks the photo to 1024 px (this also removes the location) and sends it to the Worker. The Worker holds the Gemini key; the key is never in the app or the repo. The app does not save the photo, only the problem name and urgency.
- **Safety filter on the phone:** any AI line with a chemical name, a dose or spraying advice is removed and the farmer is told. The app always adds "take photos and a sample to the Krishi Kendra" and "do not spray blindly". If nothing safe is left, it falls back to the guided questions.
- Any failure (no internet, daily limit, not a plant, unclear photo) returns to the photo screen and the guided questions still work.
- **Not tested against the real Gemini** (only a pretend one). Your first live test is the proof.

### Day 5 - Admin list (this phone only) and a test guide
- On the welcome screen, **Admin (this phone)** asks the person to choose a 4-digit admin PIN the first time. After that the PIN opens a list of every farmer who registered **on this phone**: name, mobile, village, plants, and how many check-ins, photo checks and rain entries.
- **Download list (CSV)** saves the list as a file that Excel or Google Sheets can open (Marathi and Hindi names are kept). Cells that start with `=`, `+`, `-` or `@` get a leading apostrophe, so a farmer's name cannot run as a spreadsheet formula.
- **This is not a central registry.** Each farmer's data lives only on their own phone, so the list shows only the farmers on the phone you are holding. It is useful when one phone is shared (for example at a Krishi Kendra stall) or for a demo. The PIN only keeps casual users out: it is checked inside the app on the phone, so it is not strong security.
- A real "all farmers" admin dashboard needs a small online database. That is the first thing to add next (see "Next steps").
- [TESTING.md](TESTING.md) is a one-page guide for testing the app with a farmer.

### Day 4 - "Speak, and show a photo"
- **Voice answers:** on every check-in and photo question there is a 🎤 *Speak your answer* button. The farmer says "dry", "पिवळी", "हो" and the app picks the answer. If it did not understand it says **"I did not understand. Please say it again."** (on screen and aloud). After two misses it reminds the farmer that the answers can also be tapped.
- The app never guesses: "not wet", "yes and no" or silence all lead to *say it again*. Marathi, Hindi and English words are understood on any screen.
- If the phone cannot listen (or the microphone is blocked) the button is hidden or a friendly message appears, and the answers can still be tapped.
- **Photo check:** the farmer takes or chooses a photo of the problem (leaf, insects or eaten parts, a weed, fruit/flower/pod), then answers 3 tap-or-voice questions (what is wrong, how many plants). The app gives how urgent it is, a **do** list and a **do not** list, each line readable aloud.
- **Without the AI option, the app does not read the photo.** It says so on screen. The photo stays on the phone: it is shown for the farmer and never saved or sent anywhere. Only the farmer's answers are saved, and shown in the records by year.
- **Safety rule:** only general causes ("can come from a fungus or bacteria"). No chemical names, no doses. A sure diagnosis always goes to the Krishi Kendra with photos and a sample.

### Day 3 - "What do I do this week?"
- **Weekly check-in:** 5 tap questions (soil moisture, leaves, weeds, insects, last watering). No typing.
- Farmer enters the **planting date** (crops) once; the app works out the growth stage (for example "Growing leaves and stems, day 60"). Fruit trees use the season of the year instead.
- Farmer sets the **place** once: GPS button or a list of 35 Maharashtra districts (GPS position is rounded to about 1 km).
- Reads the **4-day weather forecast** (Open-Meteo, free, no key) and the rain the farmer logged in the last 7 days.
- Gives one clear **watering decision** (water now / water soon / wait for rain / soil is wet / stop before harvest / only rain on this farm) and, for pump farms, how many hours to run the pump per acre.
- Shows a green **"What to do this week"** list and a red **"What NOT to do"** list. Every line has a speaker button in Marathi, Hindi or English.
- **Safety rule:** the app never names a pesticide or a dose. For insects or leaf spots it says: take a photo, show a leaf at the Krishi Kendra, do not spray blindly, follow the label.
- Works with no internet: if the forecast cannot be loaded, the advice comes from the farmer's answers and says so. A forecast is kept for 3 hours (and up to 2 days as a fallback).
- Every check-in is saved and listed in the yearly records.

### Day 2 - "What should I grow?"
- Ranks the plants for **your** farm: soybean, cotton, onion (crops) or pomegranate, guava (fruit trees)
- **Water budget:** compares how long your water lasts and how much your pump gives with what each plant needs, and says how many acres your water can really serve
- Farmer picks when to plant; the app also finds the best planting month for each plant
- Every plant gets a verdict (Good / Possible with care / Not recommended) and plain-language reasons, each readable aloud in Marathi, Hindi or English
- Crops and fruit trees are two tabs on the same screen. The farmer can keep up to 2 crops and 2 fruit trees at once. All of them show on the dashboard, check-in and photo check. Taking a plant off and choosing it again brings back its planting date.
- Profit estimate per acre from MSP / mandi prices (dated, approximate)

### Day 1 - foundation

- Language choice (Marathi / Hindi / English) that is remembered
- Speaker button on every line, using the phone's own voice
- Account with mobile number + 4-digit PIN and a consent tick box
- Guided farm setup, one question per screen with a progress bar:
  soil type, soil pH (or "I don't know"), land in acres,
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
| 2 ✅ | Water budget engine + crop / fruit tree recommender (239 plants in three tabs: 82 crops, 79 vegetables and 78 fruit trees; soybean, onion, cotton, pomegranate and guava first, then tur, gram, wheat, maize, groundnut, jowar, sugarcane, tomato, chilli, brinjal, bajra, turmeric, banana, mango, papaya, grapes, custard apple, lemon, orange and pineapple) |
| 3 ✅ | Weekly check-in and "do / don't do" advice, weather-based alerts |
| 4 ✅ | Photo check for disease / pest / weed (photo + guided questions), voice answers ("didn't understand, say again") |
| 5 ✅/⏳ | Admin list, screenshots and test guide: done. Testing with real farmers and fixing what they find: you + me, next |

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

This runs seven things:
1. **Static checks:** JavaScript syntax, HTML structure, script order, offline cache list, and that every text exists in all 3 languages.
2. **Engine tests (`tests/engine.js`):** hand-checked cases for the water budget and recommender, plus a sweep of ~100,000 different farms and planting months to make sure the engine never gives a nonsense answer.
3. **Advice tests (`tests/advice.js`):** growth stages, every watering rule, rain-only farms, weather warnings, pump hours, the weather module (parse, cache, offline), and a sweep of about 780,000 answer combinations that checks the safety rule (no pesticide names or doses, never "water" and "do not water" together).
4. **Voice and photo tests (`tests/photo.js`):** about 200 spoken phrases in Marathi, Hindi and English (including phrases that must be refused), every photo-check combination (a safety rule must hold in all of them), and a scan of every text for chemical names and doses.
5. **Admin tests (`tests/admin.js`):** admin PIN, the farmer list, and the CSV (a name that starts with `=` cannot become a formula; quotes and commas stay in one cell; no PIN or hash leaves the app).
6. **AI tests (`tests/ai.js`):** the safety filter (chemical names, doses, spray advice, in 3 languages) and the Worker with a pretend Gemini: allowed origin, bad requests, the key never leaking, error mapping.
7. **App walkthrough (`tests/smoke.js`):** opens the real app in a fake browser (with fake weather, fake GPS and a fake microphone) and acts like a farmer: register → farm setup → suggestions → choose plants → planting date → place → check-in → advice → rain log → yearly records, in all 3 languages.

## Project structure

```
index.html          page shell
css/style.css       styles (large buttons, high contrast)
js/i18n.js          all text in Marathi, Hindi, English
js/crops.js         facts about the 239 plants (prices, water need, sowing months)
js/engine.js        water budget + recommender (plain rules, explainable)
js/i18n2.js         texts for the suggestion screens
js/i18n3.js         texts for the check-in and advice screens
js/places.js        35 Maharashtra districts with coordinates
js/weather.js       forecast from Open-Meteo, with saved copy for offline
js/advice.js        growth stage + weekly do / don't rules (plain rules, explainable)
js/i18n4.js         texts for voice answers and the photo check
js/voice.js         the microphone + what words mean which answer (Marathi / Hindi / English)
js/photo.js         photo-check questions and do / don't rules
js/storage.js       saves users, farm details, rain entries and chosen plants
js/speech.js        speaker button (browser text-to-speech)
js/ui.js            small HTML helpers
js/screens.js       every screen
js/app.js           taps, forms, navigation
sw.js, manifest.json   offline mode + installable app
tests/              automated checks (check.js, engine.js, advice.js, photo.js, admin.js, ai.js, smoke.js)
worker/worker.mjs   Cloudflare Worker that calls Gemini (holds the key)
js/config.js        the Worker address (empty = AI off)
js/ai.js            sends the photo to the Worker and filters the answer
AI-SETUP.md         step-by-step AI setup
docs/screenshots/   pictures used in this README
TESTING.md          how to test the app with a farmer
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

- **The AI photo check is optional and unverified against the real Gemini.** It can be wrong, depends on a free daily limit, and sends the photo to Google when the farmer agrees. Without it, no AI reads the photo: there is no trained model for cotton, onion, pomegranate or guava diseases that I could verify, and the app has no server. A wrong guess on a real crop is worse than none, so the farmer describes what they see. If you later get a model that covers your plants and has been tested on real field photos, it can be added to `js/photo.js`.
- **Voice input uses the phone's browser.** It works in Chrome on Android. In Chrome the audio is processed by Google's servers, so it needs internet and the farmer's voice leaves the phone for that moment. Say this to farmers (and add it to the consent text before real use). Other browsers just show no microphone button.
- Voice recognition accuracy for Marathi has not been tested on real farmers' voices. The word lists in `js/voice.js` were written by Claude: please add the words farmers really say.
- Pump flow is assumed, not measured. The app says so on screen. Later it will ask for pump HP or measured flow.
- The Day 2 suggestion does not use the rain you log. The Day 3 weekly advice does (rain of the last 7 days).
- Weather comes from [Open-Meteo.com](https://open-meteo.com/). The free service's browser access (CORS) and attribution terms were **not verified**: the app credits Open-Meteo on screen and works without it, but test it once on the real site and read their terms before sharing widely. The live call could not be tested in the build sandbox (tests use a fake forecast).
- Water-need and stage rules for each plant are general guidance (see the confidence list above), not a replacement for the local agriculture officer.
- Marathi and Hindi texts were written by Claude. Please have a native speaker read `js/i18n.js`, `js/i18n2.js` and `js/i18n3.js`.
- 239 plants (82 crops, 79 vegetables, 78 fruit trees). Flowers (marigold, aster), plantation spices (pepper, nutmeg, coffee) and fodder are included and flagged niche. A farmer can choose as many plants as they like, from any tab (no limit). 90 were added on 26 Dec 2026 with rough prices and approximate numbers only: fodder, millets, spices, medicinal crops, exotic vegetables, leafy greens, regional and cool-climate fruit. Plants with a small market, a special climate or a local buyer are flagged `niche: true` in `js/crops.js`: they are ranked 20% lower, never shown as 'good', and carry a warning line. The engine cannot see climate, so apple, mangosteen, date palm, coconut and similar plants need a human check of the local weather. Masur, barley, niger and rabi jowar also use confirmed MSP (PIB); cowpea, horse gram, coriander seed, rala, sava, castor, all new vegetables and all new fruit trees have rough prices. Kokum, arecanut, strawberry and avocado suit only some regions (Konkan or cool hills). Prices of tur, maize, groundnut, jowar, bajra, paddy, ragi, moong, urad, sunflower, sesame, soybean and cotton (Kharif MSP 2026-27, PIB 13 May 2026), wheat, gram, safflower and mustard (Rabi MSP 2027-28, PIB 30 Sep 2026) and sugarcane (FRP Rs 365 per quintal, 2026-27) come from government announcements. Tomato is one mandi on one day. The **prices of every other plant (vegetables, spices, most fruit trees) are rough guesses**, and the app ranks those on the weak-market price only (`priceRough` in `js/crops.js`), so a guess can't push a plant to the top, not looked up. **Yields, costs, water need, soil and pH fit of the plants added on 25-26 Dec 2026 (all three batches) are approximate (tagged APPROX in `js/crops.js`)** and have not been checked by an agriculture officer. Adding a plant means adding one entry in `js/crops.js` plus its name in `js/i18n2.js`.
- The suggestion list has three tabs (Crops, Vegetables, Fruit trees), shows the best 5 of each and a "Show more" button. A farmer can keep as many plants as they want at once, from any tab (no limit).
- Not added: coconut and other plants that are counted in nuts or pieces, not weight, because the app works in quintals.

## Next steps (after the 26th)
- **Online database** (for example Firebase or Supabase, both have free plans) so an admin can see all farmers on all phones, and so a farmer keeps their data if they change phones. This needs a proper login and a privacy notice.
- **More plants:** each new plant is a block of data in `js/crops.js` plus its stages. Get the numbers from the Krishi Vigyan Kendra or the agriculture university.
- **Native-speaker review** of every Marathi and Hindi text and the voice word lists.
- **A photo model** only if one exists for your plants and has been tested on real field photos.

## Notes

- **PIN safety:** the PIN is scrambled before saving, but this is not strong security. Real login (SMS OTP + a server) comes in a later phase.
- **Marathi voice:** some phones have no Marathi voice. The app then uses a Hindi voice, which reads Marathi reasonably well.
- **Advice disclaimer:** advice will follow agriculture university guidelines. For pesticides always read the product label and ask your local agriculture officer.

## Plant problems and official advice (Day 11)

A new screen, "Plant problems and official advice" (dashboard button, and a button on the photo screen), lists known pests and diseases for 13 plants (soybean, tur, gram, wheat, tomato, cotton, onion, pomegranate, banana, ber, paddy, moong, urad): 41 problems in all, in Marathi, Hindi and English with a speaker on every line.

- **Source:** the Dept. of Agriculture IPM packages (NIPHM), downloaded as PDFs. Every product line in `js/library.js` is copied from one of these PDFs, with the page number. The file is GENERATED by a script that checks the exact words against the PDF; do not edit it by hand.
- **Banned and restricted products are left out.** The 2014-2019 PDFs still recommend some (triazophos, phorate, carbaryl, monocrotophos, quinalphos, chlorpyrifos, dimethoate, mancozeb and others). A deny list blocks them in the data, in the screen, and in `tests/library.js`.
- **Only a short list of checked products appears** (e.g. chlorantraniliprole, hexaconazole, azoxystrobin, neem, Bt, Trichoderma). Doses are shown exactly as the guide writes them (per hectare or per acre). 1 hectare is about 2.5 acres.
- **Written by Claude, not from the PDFs:** the "what it looks like" text and the general first steps. Please have an agriculture officer check them. Marathi and Hindi are not checked by a native speaker.
- **The AI photo check is unchanged:** it still never names a product. The library is a separate, browsable page. The farmer compares the photo with the listed problems. It does not "match" the photo automatically.
- **Known limits:** the guides are 2014-2019 and registrations change; they list no spray for some problems (the screen says so); doses were not converted from per hectare to per acre; only 13 plants are covered. To add more plants, download the NIPHM PDF, ask Claude to add its problems and regenerate `js/library.js`.


## Photos in the problem library (Day 12)

30 of the 41 problems show an example photo (`images/lib/<problem id>.jpg`, about 13 KB each). The photos are cut from the government NIPHM IPM guides (the plates and the "damage symptoms" pictures) and every photo shows its source guide and page. Problems without a clear, labelled photo in the guide have none (soybean rust, pigeon pea wilt and sterility mosaic, tomato leaf curl, wheat loose smut, pomegranate bacterial blight, banana bunchy top, ber leaf spot and the three black/green gram problems). The photos are examples only: the plant may look a little different. The gram pod borer uses the same Helicoverpa caterpillar photo as the pigeon pea one.

## AI check errors (Day 12)

When "check by AI" fails, the page now jumps to the top and shows a red box with the reason and a short code: 429 (daily limit), 502/503 (Google busy or Worker problem), 413 (photo too big), timeout, or network (no internet or wrong address). If you see no AI button at all, `aiUrl` in `js/config.js` is empty again.


## Search on the "what should I grow" screen (Day 13)

One search box over all three kinds (crops, vegetables, fruit trees). Type any letters and every plant with those letters anywhere in its name shows (English, Marathi or Hindi name; capitals and spaces do not matter). "w" shows many, "whe" fewer. Names that start with the letters come first. Each result card says which kind it is and can be chosen or removed right there. Clearing the box brings the three tabs back.

## Ten more official guides (Day 15)

Added the NIPHM guides for Brinjal, Chilli, Groundnut, Maize, Sugarcane, Potato, Okra, Cabbage and Cauliflower, Grapes and Mango.
- The library now has 89 problems over 24 plant ids, with 65 example photos cut from the guides (credit and page shown under each photo).
- Spray lines are copied only from the guide text (each quote is checked against the PDF by the generator). Banned or restricted products are removed.
- Mango, Maize and Cabbage/Cauliflower guides mostly list banned or restricted products, so those plants show few or no spray lines (steps, description and photos only).
- Some problems have no clear labelled photo in the guide; they show a leaf icon instead.
- Doses are as written in each guide (per acre or per hectare). Guides are from 2014-2019, so product registrations may have changed.
- Marathi/Hindi texts and "what it looks like" texts were written by Claude and are not yet expert-reviewed.
- After every upload of the zip, set `aiUrl` again in `js/config.js`. Upload `images/lib` too.

## Ten more official guides (Day 16)

Added the NIPHM guides for Mustard, Guava, Citrus (lemon, orange, mosambi), Pearl millet (bajra), Sorghum (jowar), Fenugreek (methi), Fig, Amla, Curry leaf and Jackfruit.
- The library now has 152 problems over 41 plant ids, with 104 example photos from the guides (credit and page shown under each).
- Guava, Fig, Amla, Jackfruit, Fenugreek and Mustard sawfly show no spray lines: the guides list only banned products, neem, natural enemies or nothing. They show steps, description and photos.
- Allowed lines are only quoted from the guide text (checked against the PDF by the generator): e.g. imidacloprid / thiamethoxam for citrus psylla, seed treatments for bajra and jowar, NPV and neem for jowar.
- Marathi/Hindi and "what it looks like" texts are written by Claude and not yet expert-reviewed. Guides are 2014-2019, so product registrations may have changed.
- Cache name is now krishi-sathi-v20. After every upload of the zip, set `aiUrl` again in `js/config.js`, and upload `images/lib` too.

## Eleven more official guides (Day 17)

Added from the NIPHM AESA guides: Watermelon, Cucurbitaceous vegetables (cucumber, bottle/bitter/ridge/snake/ash/sponge/ivy/pointed gourd, pumpkin, tinda, muskmelon), Pea, Coconut, Papaya, Coriander, Garlic, Ginger, Sapota, Sunflower, Turmeric.

- 257 problems now (105 new) over 64 plants, 153 photos (49 new, cut from the guides).
- Spray lines are shown only where the guide lists an allowed product (neem, NSKE, imidacloprid, carbendazim, sulphur, copper oxychloride, NPV/Bt, metalaxyl seed treatment). Banned or restricted products in these guides (zineb, mancozeb, trichlorfon, malathion, carbofuran, dinocap, benomyl, triadimefon, dichlorvos, cypermethrin, monocrotophos) are not shown.
- Watermelon, Garlic, Ginger, Turmeric, Sapota and Coconut have few or no spray lines because their guides list mostly neem, traps and cultural steps.
- Photos are missing for problems whose guide pages only have life-cycle drawings (many insects).
- Marathi and Hindi text and "what it looks like" descriptions are written by Claude, not reviewed by an expert or native speaker. Guides date from 2014-2019.
- Cache bumped to v21. `sulphur` added to the allowed list (generator and tests).

## Eight more official guides (Day 18)

Added from the NIPHM AESA guides: Cumin, Fennel, Black pepper, Arecanut, Drumstick (moringa), Litchi, Lentil (masur), Rajma (also used for French bean).

- 340 problems now (83 new) over 72 plants, 181 photos (28 new).
- The Small and Large Cardamom guides were not added because the app has no cardamom plant yet.
- Spray lines appear only where the guide lists an allowed product (neem, NSKE, sulphur, copper oxychloride, difenoconazole, Trichoderma). Banned ones in these guides (mancozeb, zineb, dinocap and others) are not shown. Lentil, rajma, fennel, arecanut and black pepper have almost no spray lines because their guides list mostly cultural steps.
- Many disease photos in these guides are only small pictures inside life-cycle diagrams, so several problems have no photo.
- Marathi and Hindi text and "what it looks like" descriptions are written by Claude, not reviewed by an expert or native speaker.
- Cache bumped to v22.

## Eight more official guides (Day 19)

Added from the NIPHM AESA guides: Custard apple, Broccoli, Strawberry, Pear, Walnut, Kiwi, Loquat, and the newer Chickpea guide (its new problems apply to both gram and Kabuli gram).

- 417 problems now (77 new) over 79 plants, 205 photos (24 new).
- Tea was not added because the app has no tea plant. Brinjal-R was not added because brinjal already has a guide.
- Only Broccoli caterpillars show spray lines (NSKE and SlNPV, quoted from the guide). The other guides list banned products, neem or natural enemies only, so they show cultural steps.
- Many photos in these guides are natural enemies or life-cycle drawings, so several problems have no photo.
- Marathi and Hindi text and "what it looks like" descriptions are written by Claude, not reviewed by an expert or native speaker.
- Cache bumped to v23.

## Nine more official guides (Day 20)

Added from the NIPHM AESA guides: Castor, Sesame, Safflower, Horse gram, Moth bean, Lablab bean (val / pavta), Pineapple, Peach, Spinach.

- 524 problems now (107 new) over 89 plants, 236 photos (31 new).
- The Tobacco guide was not added because the app has no tobacco plant.
- Spray lines appear only where the guide lists an allowed product (neem, NSKE, Bt, NPV, Beauveria, lime sulphur, sulphur, carbendazim). Many lines the guides give (dimethoate, malathion, dichlorvos, trichlorfon, quinalphos, carbaryl, benomyl and others) are banned or restricted and are never shown.
- The Castor, Safflower and several other oilseed guides only have life-cycle drawings, so those problems have no photo.
- Marathi and Hindi text and "what it looks like" descriptions are written by Claude, not reviewed by an expert or native speaker. Guides date from 2014-2019.
- Cache bumped to v24.


## Day 21
Library grows to 626 problems and 296 photos from 8 more NIPHM AESA guides: Tapioca (cassava), Passion fruit, Mint, Coffee, Persimmon, Cherry, Apricot, Apple. Spray lines are shown only where the guide gives a permitted product (neem, copper oxychloride, lime sulphur, and for apple scab difenoconazole, hexaconazole, sulphur, carbendazim). Clove and Betelvine guides were skipped because the app has no such plants. Marathi and Hindi texts are written by Claude and not expert reviewed. Cache v25.
