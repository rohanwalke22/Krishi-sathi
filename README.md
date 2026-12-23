# 🌱 Krishi Sathi (कृषी साथी)

A farm advisor for farmers, in **Marathi, Hindi and English**. It guides the farmer step by step, from choosing a crop or fruit tree to harvest. Every line on screen has a speaker button, so farmers who cannot read well can listen.

> **Status: Day 1 of 5.** Foundation is done. See the roadmap below.

## What works today (Day 1)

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
| 2 | Water budget engine + crop / fruit tree recommender (soybean, onion, cotton, pomegranate, guava) |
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

This checks the JavaScript syntax, the HTML structure, that every text exists in all 3 languages, and walks through the whole app (register → setup → rain → yearly records) in a fake browser.

## Project structure

```
index.html          page shell
css/style.css       styles (large buttons, high contrast)
js/i18n.js          all text in Marathi, Hindi, English
js/storage.js       saves users, farm details and rain entries
js/speech.js        speaker button (browser text-to-speech)
js/ui.js            small HTML helpers
js/screens.js       every screen
js/app.js           taps, forms, navigation
sw.js, manifest.json   offline mode + installable app
tests/              automated checks
```

## Notes

- **PIN safety:** the PIN is scrambled before saving, but this is not strong security. Real login (SMS OTP + a server) comes in a later phase.
- **Marathi voice:** some phones have no Marathi voice. The app then uses a Hindi voice, which reads Marathi reasonably well.
- **Advice disclaimer:** advice will follow agriculture university guidelines. For pesticides always read the product label and ask your local agriculture officer.
