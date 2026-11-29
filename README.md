# VoiceSync AI

A voice-first project update assistant for supervisors in small and medium manufacturing units in India.

A supervisor speaks in Hindi, English or Hinglish, for example:

> "Project A do din late ho gaya"

The app understands the project, the intent (delay or material received) and the number of days. It asks for confirmation, and only after "Haan" does it update the delivery date and save the change in the activity history.

Hackathon: Scaler x Wispr Flow, Round 2. Theme: Livelihoods and small business (extension of my Round 1 idea).

## Run with Docker (one command, no API keys)

```bash
docker compose up --build
```

Open http://localhost:3000 in Chrome or Edge. The app starts and shows its main screen without any secret keys.

## Try these

- Tap the mic and say "Project A do din late ho gaya", then press Haan. The delivery date moves by 2 days and the card turns amber.
- Say "Project B late ho gaya". The app asks "Kitne din?". Tap the mic again and say "teen".
- Tap the sample command "Project A 10 din delay". Delays over 7 days show a red warning and a "Pakka Haan" button.
- Say something unclear. The app asks a question and never saves a guess.
- In the Pending tab, press "Mark Received" to mark material as received.
- If the mic does not work, use the text box or the sample command buttons.

## How it works

1. The browser Web Speech API turns speech into text (live transcript on screen). Speech synthesis reads the app's questions aloud.
2. The Express server parses the text with JavaScript rules: project, intent and days, including Hindi, English and mixed number words.
3. If something is missing, the server asks one short question. The client sends the next answer together with the earlier context.
4. Nothing is saved until the supervisor confirms. `POST /api/updates` validates everything again before writing to `server/data/data.json`.

## API

| Route | What it does |
|---|---|
| `GET /api/projects` | Projects with delay days and status (green, amber, red) |
| `GET /api/history` | Recent updates |
| `POST /api/parse` | Understands a command. Saves nothing |
| `POST /api/updates` | Saves a confirmed update |

## Tech stack

React (Vite) + Tailwind CSS, Node.js + Express, JSON file storage, Web Speech API.
No paid AI API and no secret keys are needed.

## Project structure

```
client/   React app (voice input, confirmation card, dashboard tabs)
server/   Express API, rule-based parser, data.json
Dockerfile, docker-compose.yml
```

## Run for development

```bash
cd server && npm install && npm test && node server.js
cd client && npm install && npm run dev
```

Open http://localhost:5173. The Vite dev server proxies /api to port 3000.

## Limits

- Speech recognition works best in Chrome or Edge and needs internet, because the browser sends audio to its speech service. A text box is always available as a fallback.
- Scope is only material delivery and project delay updates. No login, attendance, payroll or full ERP.
- Command understanding is rule-based, so unusual phrasings may need a rephrase.
- Hindi and English are supported. Marathi is planned.
- Updates made inside a Docker container are not kept after the container is removed.
