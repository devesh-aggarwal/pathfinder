// Tool definitions (the JSON schemas Claude sees) + their server-side handlers.
//
// The agent loop in server.js stays generic — it dispatches any tool_use block
// to `runTool(name, input)`. Add a tool by adding one entry to TOOL_DEFS and one
// case to runTool.

import { searchTrails, getTrailById, getWeather } from "./trails.js";

export const TOOL_DEFS = [
  {
    name: "search_trails",
    description:
      "Find candidate hiking trails near a location, optionally filtered by length, " +
      "difficulty, or features (e.g. 'waterfall', 'summit', 'redwoods'). Returns a short " +
      "list of matches. Call this FIRST to discover candidates, then use get_trail_details " +
      "on the few that best fit the user's request. Difficulty is one of easy, moderate, hard.",
    input_schema: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "City/region to search near, e.g. 'Boulder, CO' or 'Seattle'.",
        },
        max_distance_miles: {
          type: "number",
          description: "Only return trails at or below this round-trip mileage.",
        },
        min_distance_miles: {
          type: "number",
          description: "Only return trails at or above this round-trip mileage.",
        },
        max_difficulty: {
          type: "string",
          enum: ["easy", "moderate", "hard"],
          description: "Cap on difficulty (e.g. 'moderate' excludes hard trails).",
        },
        features: {
          type: "array",
          items: { type: "string" },
          description: "Desired features to match, e.g. ['waterfall', 'lake'].",
        },
      },
      required: ["location"],
    },
  },
  {
    name: "get_trail_details",
    description:
      "Get full detail for one trail by id: elevation profile summary, parking/permits, " +
      "dog/kid-friendliness, crowds, cell coverage, water sources, and seasonal hazards. " +
      "Use the trail's latitude from here when calling compute_hike_timing.",
    input_schema: {
      type: "object",
      properties: {
        trail_id: { type: "string", description: "The trail id from search_trails." },
      },
      required: ["trail_id"],
    },
  },
  {
    name: "get_trail_weather",
    description:
      "Get a weather forecast overview for a trail on a given date (sky, high/low, wind, " +
      "precip chance, and any thunderstorm window). Use this to warn about timing — e.g. " +
      "starting before an afternoon storm window.",
    input_schema: {
      type: "object",
      properties: {
        trail_id: { type: "string", description: "The trail id." },
        date: {
          type: "string",
          description: "Date as YYYY-MM-DD. Omit for today.",
        },
      },
      required: ["trail_id"],
    },
  },
  {
    name: "compute_hike_timing",
    description:
      "Deterministically compute how long a hike takes and the latest safe start time " +
      "before sunset. Uses Naismith's rule (distance + elevation) for duration and a solar " +
      "calculation for sunset. ALWAYS use this for timing/daylight math instead of estimating " +
      "yourself. Pass the trail's latitude and elevation_gain_ft from get_trail_details.",
    input_schema: {
      type: "object",
      properties: {
        distance_miles: { type: "number" },
        elevation_gain_ft: { type: "number" },
        latitude: {
          type: "number",
          description: "Trail latitude in degrees (from get_trail_details).",
        },
        date: { type: "string", description: "Date as YYYY-MM-DD. Omit for today." },
        pace: {
          type: "string",
          enum: ["leisurely", "moderate", "brisk"],
          description: "Hiking pace. Default moderate.",
        },
      },
      required: ["distance_miles", "elevation_gain_ft", "latitude"],
    },
  },
];

// --- Handlers -------------------------------------------------------------

const PACE_MPH = { leisurely: 1.5, moderate: 2.0, brisk: 2.5 };

function dayOfYear(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((date.getTime() - start) / 86400000);
}

function fmtClock(hoursDecimal) {
  // Wrap into 0–24 and format as h:mm AM/PM (local solar approximation).
  let h = ((hoursDecimal % 24) + 24) % 24;
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const m = min === 60 ? 0 : min;
  const hh = min === 60 ? hr + 1 : hr;
  const ampm = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

/**
 * Approximate sunset as a local solar time for a latitude and date.
 * Ignores longitude and the equation of time (so it's ±~15 min) — good enough
 * to drive "start by X" guidance, and it's a real computation, not a guess.
 */
function sunsetSolarHours(latitudeDeg, date) {
  const N = dayOfYear(date);
  const decl =
    23.45 * Math.sin((2 * Math.PI * (284 + N)) / 365) * (Math.PI / 180); // radians
  const lat = latitudeDeg * (Math.PI / 180);
  const cosH = -Math.tan(lat) * Math.tan(decl);
  // Clamp for polar day/night edge cases.
  const clamped = Math.max(-1, Math.min(1, cosH));
  const H = Math.acos(clamped) * (180 / Math.PI); // degrees
  const sunsetHours = 12 + H / 15;
  const dayLengthHours = (2 * H) / 15;
  return { sunsetHours, dayLengthHours };
}

export function computeHikeTiming({
  distance_miles,
  elevation_gain_ft,
  latitude,
  date,
  pace = "moderate",
}) {
  const mph = PACE_MPH[pace] || PACE_MPH.moderate;
  // Naismith's rule: horizontal time + 1 hr per ~2000 ft of climb.
  const horizontalHours = distance_miles / mph;
  const climbHours = (elevation_gain_ft || 0) / 2000;
  const durationHours = horizontalHours + climbHours;

  const d = date ? new Date(`${date}T12:00:00Z`) : new Date();
  const { sunsetHours, dayLengthHours } = sunsetSolarHours(latitude, d);

  const bufferHours = 0.5; // finish 30 min before sunset
  const latestStartHours = sunsetHours - durationHours - bufferHours;

  const durMin = Math.round(durationHours * 60);
  return {
    pace,
    estimated_duration: `${Math.floor(durMin / 60)}h ${durMin % 60}m`,
    estimated_duration_hours: Number(durationHours.toFixed(2)),
    approx_sunset_local: fmtClock(sunsetHours),
    daylight_hours: Number(dayLengthHours.toFixed(1)),
    latest_safe_start_local: fmtClock(latestStartHours),
    buffer_minutes: 30,
    note:
      "Sunset is a solar approximation (±~15 min, ignores longitude). Latest start " +
      "leaves a 30-minute daylight buffer at the finish.",
  };
}

/**
 * Generic dispatcher used by the agent loop. Always returns a JSON-serializable
 * value; never throws — tool errors come back as { error } so the model can adapt.
 */
export function runTool(name, input) {
  try {
    switch (name) {
      case "search_trails": {
        const results = searchTrails(input);
        return {
          count: results.length,
          results,
          ...(results.length === 0 && {
            hint: "No matches. This prototype only has trails near Boulder CO, the SF Bay Area, Seattle WA, and Phoenix AZ.",
          }),
        };
      }
      case "get_trail_details": {
        const trail = getTrailById(input.trail_id);
        return trail || { error: `No trail with id '${input.trail_id}'.` };
      }
      case "get_trail_weather": {
        const wx = getWeather(input.trail_id, input.date);
        return wx || { error: `No trail with id '${input.trail_id}'.` };
      }
      case "compute_hike_timing":
        return computeHikeTiming(input);
      default:
        return { error: `Unknown tool '${name}'.` };
    }
  } catch (err) {
    return { error: `Tool '${name}' failed: ${err.message}` };
  }
}
