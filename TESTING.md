# Testing Krishi Sathi with a real farmer

The automatic tests check that the app works. They cannot check that a farmer **understands** it.
Only a farmer can tell you that. Do this with 1 to 3 people (a farmer, a farmer's family member, or a relative who does not use apps much).

## Before you start (2 minutes)
1. Open the app on a phone in **Chrome**. Use the real GitHub Pages link.
2. Tell the person: "This app helps with farming. I am testing the app, not you. If something is confusing, that is my mistake."
3. Say that the details they type (name, mobile, farm) are saved **only on this phone**.
4. Ask before you take any photo or note of the screen.
5. Do not help unless they are stuck for more than 20 seconds. Write down where they got stuck.

## Tasks to give (one at a time, in their own language)
| # | Task | What to watch |
|---|---|---|
| 1 | "Open the app and make an account." | Do they find the buttons? Do they understand the PIN? |
| 2 | "Tell the app about your farm." | Which question is confusing? Do they know their soil, pH, acres, pump hours? |
| 3 | "Find out what you could plant." | Do they understand the colours and the reasons? |
| 4 | "Tap the speaker next to a line." | Is the voice clear? Is the Marathi or Hindi voice understandable? |
| 5 | "Do this week's check-in. Use your voice for 2 answers." | Does the microphone understand them? How many tries? Which words did they say? |
| 6 | "Pretend a leaf has spots. Use the photo check." | Do they know what to choose? Do they trust the advice? |
| 7 | "Write down today's rain." | Is the date and mm entry clear? |

## Write down (one line each)
- Where did they stop, hesitate or tap the wrong thing?
- Which words did they say to the microphone that it did **not** understand? (Add them to `js/voice.js`.)
- Which Marathi or Hindi line sounded wrong or strange? (Fix it in `js/i18n*.js`.)
- Which question did they not know the answer to?
- What did they say they would use it for? What was missing?
- Did the advice match what they would do themselves? Where was it different?

## After the test
Send the notes to me (Claude) in the next chat and I will fix the items one by one. Put the 3 most useful comments in the README under "What farmers said".

## Be careful with advice
The app gives general guidance. It does not replace the Krishi Kendra or the agriculture officer. If a farmer asks about a disease or a spray, say what the app says: show the leaf at the Krishi Kendra.
