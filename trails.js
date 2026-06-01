// Mock trail dataset for the prototype.
//
// This is the ONLY part of the app that knows about a specific data source.
// To go live, replace `searchTrails` / `getTrailById` / `getWeather` with calls
// to a real provider (e.g. the AllTrails MCP tools: find_trails_near_location,
// get_trail_details, get_trail_weather_overview) — the tool layer and agent loop
// above it don't change.

export const TRAILS = [
  {
    id: "ct-001",
    name: "Royal Arch Trail",
    region: "Boulder, CO",
    lat: 39.99,
    distance_miles: 3.4,
    elevation_gain_ft: 1480,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["rock arch", "city views", "forest"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Chautauqua lot — fills early on weekends",
    permit: "none",
    typical_crowds: "high on weekend mornings",
    cell_coverage: "good at trailhead, spotty near the arch",
    water_sources: "none on trail — carry your own",
    seasonal_hazards: ["ice on the upper switchbacks Nov–Apr"],
    description:
      "Steep, sustained climb through ponderosa forest to a natural sandstone arch framing the Boulder valley.",
  },
  {
    id: "ct-002",
    name: "Mount Sanitas Loop",
    region: "Boulder, CO",
    lat: 40.02,
    distance_miles: 3.3,
    elevation_gain_ft: 1340,
    route_type: "loop",
    difficulty: "moderate",
    features: ["ridgeline", "panoramic views", "scrambling"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Free lot on Mapleton Ave, small",
    permit: "none",
    typical_crowds: "moderate to high",
    cell_coverage: "good throughout",
    water_sources: "none",
    seasonal_hazards: ["loose rock on the descent", "exposed — hot in summer afternoons"],
    description:
      "A local favorite: rocky climb up the Sanitas ridge with big front-range views, returning via a shaded valley.",
  },
  {
    id: "ct-003",
    name: "Bear Peak via Fern Canyon",
    region: "Boulder, CO",
    lat: 39.95,
    distance_miles: 8.6,
    elevation_gain_ft: 2900,
    route_type: "loop",
    difficulty: "hard",
    features: ["summit", "canyon", "panoramic views"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "NCAR or Cragmoor trailheads",
    permit: "none",
    typical_crowds: "low to moderate",
    cell_coverage: "spotty in the canyon",
    water_sources: "none — long, dry route",
    seasonal_hazards: ["afternoon thunderstorms Jun–Aug", "snow/ice on summit block in winter"],
    description:
      "A strenuous summit day up steep Fern Canyon to the rocky top of Bear Peak, one of the best viewpoints on the front range.",
  },
  {
    id: "ca-001",
    name: "Dipsea–Steep Ravine–Matt Davis Loop",
    region: "Bay Area, CA",
    lat: 37.9,
    distance_miles: 6.8,
    elevation_gain_ft: 1650,
    route_type: "loop",
    difficulty: "moderate",
    features: ["waterfall", "ocean views", "redwoods", "ladder"],
    dogs: "no dogs",
    kid_friendly: true,
    parking: "Stinson Beach lot",
    permit: "none",
    typical_crowds: "high on weekends",
    cell_coverage: "poor in the ravine",
    water_sources: "seasonal creek — not potable",
    seasonal_hazards: ["slippery wooden ladder when wet", "fog can reduce visibility"],
    description:
      "Coastal classic: ocean bluffs, a fern-lined ravine with a small waterfall and a wooden ladder, and quiet redwood groves.",
  },
  {
    id: "ca-002",
    name: "Mission Peak from Stanford Avenue",
    region: "Bay Area, CA",
    lat: 37.51,
    distance_miles: 6.0,
    elevation_gain_ft: 2150,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "panoramic views", "summit pole"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Stanford Ave lot — very limited, neighborhood permit zone",
    permit: "none",
    typical_crowds: "very high",
    cell_coverage: "good",
    water_sources: "none — fully exposed",
    seasonal_hazards: ["extreme heat and no shade in summer", "cattle on trail"],
    description:
      "A relentless, shadeless grind to the famous summit pole and Bay-wide views. Go early or at sunset to beat the heat.",
  },
  {
    id: "ca-003",
    name: "Purisima Creek Redwoods Loop",
    region: "Bay Area, CA",
    lat: 37.41,
    distance_miles: 4.5,
    elevation_gain_ft: 850,
    route_type: "loop",
    difficulty: "easy",
    features: ["redwoods", "creek", "shade"],
    dogs: "no dogs",
    kid_friendly: true,
    parking: "Higgins Canyon roadside lot",
    permit: "none",
    typical_crowds: "low to moderate",
    cell_coverage: "poor",
    water_sources: "creek — not potable",
    seasonal_hazards: ["muddy after rain"],
    description:
      "A gentle, shaded loop through towering second-growth redwoods alongside a year-round creek. Great for families.",
  },
  {
    id: "wa-001",
    name: "Rattlesnake Ledge",
    region: "Seattle, WA",
    lat: 47.43,
    distance_miles: 5.1,
    elevation_gain_ft: 1160,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["cliff ledge", "lake views", "forest"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Large lot at Rattlesnake Lake — fills by mid-morning",
    permit: "none",
    typical_crowds: "very high on weekends",
    cell_coverage: "good at the ledge",
    water_sources: "none on trail",
    seasonal_hazards: ["unfenced cliff edge — keep kids close", "muddy/icy in winter"],
    description:
      "A steady forested climb to a rocky ledge with a dramatic overlook of Rattlesnake Lake and the Cedar River valley.",
  },
  {
    id: "wa-002",
    name: "Lake Twentytwo",
    region: "Seattle, WA",
    lat: 48.08,
    distance_miles: 5.4,
    elevation_gain_ft: 1350,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["alpine lake", "waterfall", "old-growth forest"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Forest road lot — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "moderate",
    cell_coverage: "none past the trailhead",
    water_sources: "creeks and the lake — treat before drinking",
    seasonal_hazards: ["snow lingers at the lake into early summer", "slick boardwalks"],
    description:
      "A lush climb past cascading waterfalls and old-growth cedar to a cirque lake beneath the cliffs of Mount Pilchuck.",
  },
  {
    id: "az-001",
    name: "Camelback Mountain — Echo Canyon",
    region: "Phoenix, AZ",
    lat: 33.52,
    distance_miles: 2.5,
    elevation_gain_ft: 1280,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "scrambling", "desert views"],
    dogs: "no dogs",
    kid_friendly: false,
    parking: "Echo Canyon lot — closes when full, often by 7am",
    permit: "none",
    typical_crowds: "very high",
    cell_coverage: "good",
    water_sources: "none — desert, fully exposed",
    seasonal_hazards: ["dangerous heat May–Sep (rescues common)", "steep hand-over-foot scrambling"],
    description:
      "A short but intense desert scramble with railings and boulder sections to a panoramic summit over Phoenix.",
  },
  {
    id: "az-002",
    name: "Lookout Mountain Summit",
    region: "Phoenix, AZ",
    lat: 33.62,
    distance_miles: 1.2,
    elevation_gain_ft: 480,
    route_type: "out-and-back",
    difficulty: "easy",
    features: ["summit", "desert views", "quick"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Small lot off 16th St",
    permit: "none",
    typical_crowds: "low",
    cell_coverage: "good",
    water_sources: "none",
    seasonal_hazards: ["heat in summer", "loose gravel near the top"],
    description:
      "A short, steep neighborhood summit — a quick desert leg-stretcher with surprisingly good city and mountain views.",
  },
];

const DIFFICULTY_RANK = { easy: 1, moderate: 2, hard: 3 };

function norm(s) {
  return (s || "").toLowerCase().trim();
}

// Loose region match: matches on city, state, or any token the user typed.
function matchesLocation(trail, location) {
  const q = norm(location);
  if (!q) return true;
  const hay = norm(trail.region);
  if (hay.includes(q) || q.includes(hay)) return true;
  // token overlap (e.g. "boulder colorado" vs "Boulder, CO")
  const qtokens = q.split(/[\s,]+/).filter(Boolean);
  return qtokens.some((t) => t.length > 2 && hay.includes(t));
}

/**
 * Filter the dataset. All filters are optional except `location`.
 * Returns a lightweight list (no heavy detail fields) — the model fetches
 * full details only for the candidates it cares about.
 */
export function searchTrails({
  location,
  max_distance_miles,
  max_difficulty,
  min_distance_miles,
  features,
} = {}) {
  let results = TRAILS.filter((t) => matchesLocation(t, location));

  if (typeof max_distance_miles === "number") {
    results = results.filter((t) => t.distance_miles <= max_distance_miles);
  }
  if (typeof min_distance_miles === "number") {
    results = results.filter((t) => t.distance_miles >= min_distance_miles);
  }
  if (max_difficulty && DIFFICULTY_RANK[norm(max_difficulty)]) {
    const cap = DIFFICULTY_RANK[norm(max_difficulty)];
    results = results.filter((t) => DIFFICULTY_RANK[t.difficulty] <= cap);
  }
  if (Array.isArray(features) && features.length) {
    const wanted = features.map(norm);
    results = results.filter((t) =>
      wanted.some((w) => t.features.some((f) => norm(f).includes(w)))
    );
  }

  return results.map((t) => ({
    id: t.id,
    name: t.name,
    region: t.region,
    distance_miles: t.distance_miles,
    elevation_gain_ft: t.elevation_gain_ft,
    difficulty: t.difficulty,
    route_type: t.route_type,
    features: t.features,
    one_liner: t.description,
  }));
}

export function getTrailById(id) {
  return TRAILS.find((t) => t.id === norm(id) || t.id === id) || null;
}

// Deterministic pseudo-forecast so the same trail+date is stable across calls.
function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const SKY = ["clear", "partly cloudy", "overcast", "light rain", "afternoon thunderstorms"];

/**
 * Mock weather. A real implementation would call a forecast API keyed by the
 * trail's lat/lon and the date.
 */
export function getWeather(trailId, date) {
  const trail = getTrailById(trailId);
  if (!trail) return null;
  const seed = hashString(`${trailId}:${date || "today"}`);
  const high = 52 + (seed % 38); // 52–89°F
  const low = high - 12 - (seed % 10);
  const sky = SKY[seed % SKY.length];
  const windMph = 4 + (seed % 18);
  const precipChance = sky.includes("rain") || sky.includes("thunder") ? 40 + (seed % 50) : seed % 20;
  const stormWindow = sky.includes("thunder") ? "highest risk 1–5pm" : null;
  return {
    trail_id: trailId,
    date: date || "today",
    summary: sky,
    high_f: high,
    low_f: low,
    wind_mph: windMph,
    precip_chance_pct: precipChance,
    storm_window: stormWindow,
  };
}
