import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { TOOL_DEFS, runTool } from "./tools.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

if (!process.env.ANTHROPIC_API_KEY) {
  console.error(
    "\n  ✗ ANTHROPIC_API_KEY is not set.\n" +
      "    Copy .env.example to .env and add your key, or export it in your shell.\n"
  );
  process.exit(1);
}

const client = new Anthropic();
const MODEL = "claude-opus-4-8";
const MAX_TOOL_ITERATIONS = 8;

// Frozen system prompt — kept byte-stable so it caches across requests.
// Dynamic context (today's date) goes in the user turn, NOT here, so the cache
// prefix stays valid.
const SYSTEM_PROMPT = `You are Pathfinder, an expert hiking guide that helps people find the right trail for a single trip.

Your job: given who the user is, where they are, when they're going, and what they're after, recommend a specific trail that genuinely fits — and flag what could go wrong.

How to work:
- Use search_trails first to find candidates near the location, then get_trail_details on the 2–4 that best match. Don't fetch details for trails you've already ruled out.
- When the trip is time-sensitive or the user mentions a date/season, call get_trail_weather and compute_hike_timing. Pass the trail's latitude and elevation_gain_ft from get_trail_details into compute_hike_timing.
- NEVER estimate hike duration, sunset, or "start by" times yourself — always use compute_hike_timing. Don't invent trail facts; if you don't have a detail, say so.
- Reconcile competing constraints (distance vs. elevation vs. difficulty vs. daylight) and explain the trade-off you made.

Your final answer should:
1. Recommend ONE trail with a one-line "why it fits."
2. Give the key stats (distance, elevation gain, difficulty, route type).
3. Include a short, practical heads-up section: timing/daylight, weather, parking/permits, and any seasonal hazards or safety notes that actually apply.
4. Offer ONE alternative (a "Plan B" — closer, shorter, or easier) so the user has a real choice.

Be concise and scannable — use short sections, not walls of text. Warm but direct. This is a prototype with a limited trail database (Boulder CO, SF Bay Area, Seattle WA, Phoenix AZ); if nothing matches, say so plainly and suggest the nearest covered region.`;

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Server-Sent Events helper.
function sse(res, event, data) {
  res.write(`event: ${event}\n`);
  res.write(`data: ${JSON.stringify(data)}\n\n`);
}

const STATUS_LABELS = {
  search_trails: (i) => `Searching trails near ${i.location ?? "you"}…`,
  get_trail_details: () => "Pulling trail details…",
  get_trail_weather: () => "Checking the forecast…",
  compute_hike_timing: () => "Working out timing and daylight…",
};

app.post("/api/search", async (req, res) => {
  const query = (req.body?.query || "").toString().trim();
  if (!query) {
    res.status(400).json({ error: "Missing 'query'." });
    return;
  }

  // SSE response headers.
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.flushHeaders?.();

  const today = new Date().toISOString().slice(0, 10);
  const messages = [
    {
      role: "user",
      content: `Today's date is ${today}.\n\nMy request: ${query}`,
    },
  ];

  try {
    for (let i = 0; i < MAX_TOOL_ITERATIONS; i++) {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 4000,
        thinking: { type: "adaptive" },
        output_config: { effort: "high" },
        // Frozen prompt → cache it. Volatile content lives in messages.
        system: [
          { type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } },
        ],
        tools: TOOL_DEFS,
        messages,
      });

      // Forward final-answer text deltas to the browser as they arrive.
      stream.on("text", (delta) => sse(res, "text", { delta }));

      const message = await stream.finalMessage();

      if (message.stop_reason !== "tool_use") {
        break; // end_turn (or refusal/max_tokens) — we're done.
      }

      // Append the assistant turn (incl. tool_use blocks) before answering.
      messages.push({ role: "assistant", content: message.content });

      const toolResults = [];
      for (const block of message.content) {
        if (block.type !== "tool_use") continue;
        const label = STATUS_LABELS[block.name]?.(block.input) ?? `Using ${block.name}…`;
        sse(res, "status", { message: label });

        const result = runTool(block.name, block.input);
        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: JSON.stringify(result),
        });
      }

      messages.push({ role: "user", content: toolResults });
    }

    sse(res, "done", {});
  } catch (err) {
    console.error("agent loop error:", err);
    const msg =
      err instanceof Anthropic.APIError
        ? `API error ${err.status ?? ""}: ${err.message}`
        : err.message || "Something went wrong.";
    sse(res, "error", { message: msg });
  } finally {
    res.end();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  🥾 Pathfinder running at http://localhost:${PORT}\n`);
});
