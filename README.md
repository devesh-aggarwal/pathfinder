# Pathfinder 🥾

An **agentic hiking trail finder**. Describe the hike you want in plain language —
location, timing, vibe, constraints — and Pathfinder reasons over trail data,
weather, and daylight to recommend a specific trail (plus a Plan B), with a
practical heads-up on timing, parking, and hazards.

This is a one-shot search prototype: each request is independent (no saved
profiles or history yet).

## How it works

```
Browser (chat UI)
   │  POST /api/search  { query }   ← Server-Sent Events back
   ▼
Express server  ──►  Anthropic Messages API (claude-opus-4-8, adaptive thinking)
   │                      │  tool_use loop
   │   ┌──────────────────┴───────────────────────────┐
   │   search_trails   get_trail_details   get_trail_weather   compute_hike_timing
   │   └──────────────────────────────────────────────┘
   ▼
Streams status updates ("Checking the forecast…") + the final answer token-by-token
```

The model orchestrates the tool calls itself — that's the "agentic" part. The
server just runs a generic loop: call the API, run whatever tools the model
asked for, feed results back, repeat until it answers.

### Key design choices

- **Compute, don't hallucinate.** `compute_hike_timing` is a real calculation
  (Naismith's rule for duration + a solar formula for sunset / latest-safe-start),
  not a guess. The model is instructed to always use it for timing.
- **Frozen, cached system prompt.** Today's date goes in the user turn, not the
  system prompt, so the cached prefix stays valid across requests.
- **Swappable data layer.** [`trails.js`](trails.js) is the only file that knows
  the data source. It's mock data today; replace `searchTrails` /
  `getTrailById` / `getWeather` with a real API (e.g. the AllTrails MCP tools)
  and nothing above it changes.

## Run it

```bash
npm install
cp .env.example .env        # then add your ANTHROPIC_API_KEY
npm start                   # → http://localhost:3000
```

`npm run dev` restarts on file changes.

## Prototype scope

- **Trail database is mock data** covering four regions: Boulder CO, the SF Bay
  Area, Seattle WA, and Phoenix AZ. Ask for somewhere else and it'll tell you.
- **Weather is a deterministic stub** (stable per trail+date), not a live forecast.
- Sunset is a solar approximation (±~15 min; ignores longitude and DST).

## Where to take it next

- **Real data:** wire `trails.js` to a live trails + weather API.
- **Persistent profiles & history:** remember pace, max elevation gain, dogs/kids,
  dealbreakers; feed them into the system prompt to personalize "moderate."
- **Integrations:** drop the plan onto a calendar, link maps/directions.
- **Multi-day & group planning:** itineraries, mixed-ability groups.

## Files

| File | Purpose |
|------|---------|
| `server.js` | Express + the streaming tool-use agent loop |
| `tools.js` | Tool schemas (what the model sees) + handlers, incl. the daylight math |
| `trails.js` | Mock dataset + search/detail/weather — the swappable data layer |
| `public/index.html` | Chat UI (SSE streaming, light markdown rendering) |
