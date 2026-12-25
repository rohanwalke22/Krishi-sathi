# AI photo check: setup (about 20 minutes, no money)

The app works without this. Until you finish these steps the AI button is hidden and the guided questions are used.

**Safety first:** the Gemini key goes ONLY into Cloudflare. Never paste it into the app files or GitHub.

## Part 1: Gemini key (free)
1. Open https://aistudio.google.com and sign in with a Google account.
2. Click **Get API key**, then **Create API key**. Copy it somewhere private for now.
3. Do NOT turn on billing. The free tier needs none.
4. Check the current free limits yourself on Google's pricing page. They change.

## Part 2: Cloudflare Worker (free)
1. Make a free account at https://dash.cloudflare.com.
2. Go to **Workers & Pages**, then **Create**, then **Create Worker**. Name it `krishi-sathi-ai`, click **Deploy**.
3. Click **Edit code**. Delete everything. Paste the whole of `worker/worker.mjs` from this project. Click **Deploy**.
4. Open the Worker's **Settings**, then **Variables and Secrets**. Add:
   - Secret, name `GEMINI_API_KEY`, value = your Gemini key.
   - Variable (text), name `ALLOWED_ORIGIN`, value = `https://rohanwalke22.github.io`
     (only the site address, no repo name. You may add more, separated by commas, for example `https://rohanwalke22.github.io,http://localhost:8000`).
   - Optional variable `MODEL`. Leave it empty at first (default is `gemini-2.5-flash`).
5. Deploy again. Copy the Worker address shown at the top, like `https://krishi-sathi-ai.YOURNAME.workers.dev`.

Menu names in Cloudflare may look a little different. Look for the same words.

## Part 3: Connect the app
1. Open `js/config.js` on GitHub and press the pencil.
2. Set `aiUrl` to your Worker address. It must start with `https://`.
3. Commit. Wait one minute. Open the app and refresh twice (the service worker keeps the old copy once).

## Part 4: Test
1. Photo check, choose a plant, take a photo, tap **Ask the AI**.
2. First time it asks permission. Then it shows a result.

## If it does not work
- **Message says the AI could not look now:** in Cloudflare open the Worker, then **Logs**. A "model not found" error means change variable `MODEL` to a current Gemini Flash model name from Google AI Studio.
- **No AI button at all:** `aiUrl` is empty or not `https://`, or you did not refresh.
- **Nothing happens / blocked:** `ALLOWED_ORIGIN` must match the site address exactly, with no `/repo-name` at the end.
- **Limit message:** the free daily limit is used. Guided questions still work.

## Honest limits
- This was tested with a pretend Gemini only. I could not reach the real one. Your first real test is the proof.
- The AI can be wrong. The app removes chemical names and doses, and always says to confirm at the Krishi Kendra.
- On the free tier Google may use photos to improve its products. The app asks permission and says so.
- Anyone who knows your Worker address could try to use it. `ALLOWED_ORIGIN` blocks other websites, not determined people. The free key cannot bill you, but they could use up the daily limit.
