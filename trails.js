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
    region: "Seattle area, WA",
    lat: 47.43,
    drive_min_from_seattle: 35,
    distance_miles: 5.1,
    elevation_gain_ft: 1160,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["cliff ledge", "lake views", "forest"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Large lot at Rattlesnake Lake (North Bend) — fills by mid-morning",
    permit: "none",
    typical_crowds: "very high on weekends",
    cell_coverage: "good at the ledge",
    water_sources: "none on trail",
    seasonal_hazards: ["unfenced cliff edge — keep kids close", "muddy/icy in winter"],
    description:
      "A steady forested climb to a rocky ledge with a dramatic overlook of Rattlesnake Lake and the Cedar River valley. Snow-free most of the year.",
  },
  {
    id: "wa-002",
    name: "Lake Twentytwo",
    region: "Seattle area, WA",
    lat: 48.08,
    drive_min_from_seattle: 75,
    distance_miles: 5.4,
    elevation_gain_ft: 1350,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["alpine lake", "waterfall", "old-growth forest"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Forest road lot on the Mountain Loop Hwy — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "moderate",
    cell_coverage: "none past the trailhead",
    water_sources: "creeks and the lake — treat before drinking",
    seasonal_hazards: ["snow lingers at the lake into early summer", "slick boardwalks"],
    description:
      "A lush climb past cascading waterfalls and old-growth cedar to a cirque lake beneath the cliffs of Mount Pilchuck.",
  },
  {
    id: "wa-003",
    name: "Mount Si",
    region: "Seattle area, WA",
    lat: 47.49,
    drive_min_from_seattle: 35,
    distance_miles: 8.0,
    elevation_gain_ft: 3150,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "valley views", "forest", "conditioning hike"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Large lot in North Bend — Discover Pass required; fills early on weekends",
    permit: "Discover Pass",
    typical_crowds: "very high",
    cell_coverage: "good, especially up high",
    water_sources: "none — carry your own",
    seasonal_hazards: [
      "the true summit (Haystack) is an exposed Class 3 scramble — often icy/snowy into spring",
      "very crowded",
    ],
    description:
      "The classic Seattle conditioning climb: relentless forested switchbacks to a rocky perch over the Snoqualmie Valley. The main viewpoint is snow-free early; the Haystack summit block is not.",
  },
  {
    id: "wa-004",
    name: "Little Si",
    region: "Seattle area, WA",
    lat: 47.49,
    drive_min_from_seattle: 35,
    distance_miles: 4.7,
    elevation_gain_ft: 1300,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["forest", "rock walls", "low elevation"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Dedicated lot in North Bend — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "high",
    cell_coverage: "good",
    water_sources: "none",
    seasonal_hazards: ["roots and rock can be slick when wet"],
    description:
      "Mount Si's little sibling: a shorter forested climb past popular climbing crags to a modest rocky summit. Low elevation means it's reliably snow-free early in the season.",
  },
  {
    id: "wa-005",
    name: "Mailbox Peak (New Trail)",
    region: "Seattle area, WA",
    lat: 47.47,
    drive_min_from_seattle: 40,
    distance_miles: 9.4,
    elevation_gain_ft: 4000,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "panoramic views", "the mailbox", "leg-burner"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Mailbox Peak trailhead lot (North Bend) — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "moderate to high",
    cell_coverage: "good at the summit",
    water_sources: "none — long, dry climb",
    seasonal_hazards: [
      "sustained ~4,000 ft climb — pack plenty of water",
      "snow on the upper mountain commonly lingers into June",
    ],
    description:
      "A legendary leg-burner. The newer graded trail switchbacks ~4,000 ft to a summit with a namesake mailbox and big Cascade and Mount Rainier views.",
  },
  {
    id: "wa-006",
    name: "Mailbox Peak (Old Trail)",
    region: "Seattle area, WA",
    lat: 47.47,
    drive_min_from_seattle: 40,
    distance_miles: 5.6,
    elevation_gain_ft: 4000,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "extreme grade", "the mailbox"],
    dogs: "not recommended",
    kid_friendly: false,
    parking: "Mailbox Peak trailhead lot (North Bend) — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "low to moderate",
    cell_coverage: "good at the summit",
    water_sources: "none",
    seasonal_hazards: [
      "one of the steepest maintained trails in the region — relentless, rooty, easy to lose in fog",
      "snow up high into June",
    ],
    description:
      "The same ~4,000 ft of gain as the new trail in nearly half the distance — brutally steep and a local rite of passage. Only for strong, experienced hikers.",
  },
  {
    id: "wa-007",
    name: "Mount Teneriffe",
    region: "Seattle area, WA",
    lat: 47.49,
    drive_min_from_seattle: 40,
    distance_miles: 13.4,
    elevation_gain_ft: 3800,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "panoramic views", "quieter", "waterfall option"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Mount Teneriffe trailhead (North Bend) — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "low to moderate",
    cell_coverage: "good up high",
    water_sources: "seasonal creeks — treat before drinking",
    seasonal_hazards: ["long day; upper mountain holds snow into June"],
    description:
      "A long, big climb to a broad summit right next to Mount Si — bigger and far quieter than its neighbor. Can be paired with Teneriffe Falls lower down.",
  },
  {
    id: "wa-008",
    name: "Teneriffe Falls",
    region: "Seattle area, WA",
    lat: 47.49,
    drive_min_from_seattle: 40,
    distance_miles: 5.4,
    elevation_gain_ft: 1585,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["waterfall", "forest"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Mount Teneriffe trailhead (North Bend) — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "moderate",
    cell_coverage: "spotty",
    water_sources: "the falls/creek — treat before drinking",
    seasonal_hazards: ["rocks near the falls are slick"],
    description:
      "A moderate forest climb to a tall seasonal cascade — a good early-season turnaround when the high summits are still buried in snow.",
  },
  {
    id: "wa-009",
    name: "Granite Mountain",
    region: "Seattle area, WA",
    lat: 47.40,
    drive_min_from_seattle: 55,
    distance_miles: 8.6,
    elevation_gain_ft: 3800,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "fire lookout", "wildflowers", "panoramic views"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Pratt Lake trailhead (Snoqualmie Pass) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "high",
    cell_coverage: "good at the lookout",
    water_sources: "seasonal creeks — treat before drinking",
    seasonal_hazards: [
      "KNOWN AVALANCHE TERRAIN — the open south slope holds snow and is dangerous into late June/early July; NOT a safe early-June snow-free pick",
    ],
    description:
      "A steep, exposed grind to a historic fire lookout with enormous Cascade views. One of the area's premier summits, but notoriously snow-prone and avalanche-prone well into summer.",
  },
  {
    id: "wa-010",
    name: "Bandera Mountain",
    region: "Seattle area, WA",
    lat: 47.42,
    drive_min_from_seattle: 50,
    distance_miles: 8.0,
    elevation_gain_ft: 3400,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "wildflowers", "views"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Ira Spring trailhead (I-90 exit 45) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "moderate",
    cell_coverage: "spotty",
    water_sources: "seasonal creeks — treat",
    seasonal_hazards: ["steep upper boulder field", "snow lingers into June"],
    description:
      "A stiff climb sharing the Ira Spring Trail before turning up a steep boulder slope to a summit with sweeping I-90 corridor views.",
  },
  {
    id: "wa-011",
    name: "Mason Lake (Ira Spring Trail)",
    region: "Seattle area, WA",
    lat: 47.42,
    drive_min_from_seattle: 50,
    distance_miles: 6.5,
    elevation_gain_ft: 2420,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["alpine lake", "wildflowers", "views"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Ira Spring trailhead (I-90 exit 45) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "high",
    cell_coverage: "spotty",
    water_sources: "the lake and creeks — treat before drinking",
    seasonal_hazards: ["snow at the lake basin into June", "rocky upper trail"],
    description:
      "A well-built climb past wildflower meadows and rockslides to a swimmable alpine lake beneath Mount Defiance.",
  },
  {
    id: "wa-012",
    name: "Snow Lake",
    region: "Seattle area, WA",
    lat: 47.45,
    drive_min_from_seattle: 55,
    distance_miles: 7.2,
    elevation_gain_ft: 1800,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["alpine lake", "views", "wildflowers"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Alpental lot (Snoqualmie Pass) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "very high",
    cell_coverage: "spotty",
    water_sources: "the lake — treat before drinking",
    seasonal_hazards: ["the saddle holds snow into June — steep snow on the descent can be hazardous early"],
    description:
      "The most popular alpine lake near the pass: a moderate climb to a saddle then down to a large lake ringed by Cascade peaks.",
  },
  {
    id: "wa-013",
    name: "Annette Lake",
    region: "Seattle area, WA",
    lat: 47.39,
    drive_min_from_seattle: 50,
    distance_miles: 7.5,
    elevation_gain_ft: 1800,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["lake", "forest", "creek"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Annette Lake trailhead (I-90 exit 47) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "moderate",
    cell_coverage: "spotty",
    water_sources: "creeks and the lake — treat",
    seasonal_hazards: ["snow patches near the lake into early June"],
    description:
      "A steady forest climb crossing the old Milwaukee railroad grade to a quiet lake tucked beneath Silver and Abiel Peaks.",
  },
  {
    id: "wa-014",
    name: "Mount Pilchuck",
    region: "Seattle area, WA",
    lat: 48.07,
    drive_min_from_seattle: 80,
    distance_miles: 5.4,
    elevation_gain_ft: 2300,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["summit", "fire lookout", "panoramic views", "scrambling"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Mount Pilchuck trailhead (Mountain Loop Hwy) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "high",
    cell_coverage: "good at the lookout",
    water_sources: "none reliable — carry your own",
    seasonal_hazards: [
      "rocky boulder scramble to the lookout",
      "snowfields linger into July and the route is easy to lose under snow",
    ],
    description:
      "A rugged climb to a restored fire lookout perched on a rocky summit with 360° views from Rainier to the Olympics — short but stout, with a final boulder scramble.",
  },
  {
    id: "wa-015",
    name: "Heather Lake",
    region: "Seattle area, WA",
    lat: 48.08,
    drive_min_from_seattle: 75,
    distance_miles: 4.6,
    elevation_gain_ft: 1034,
    route_type: "out-and-back",
    difficulty: "easy",
    features: ["alpine lake", "old-growth forest"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Mount Pilchuck Rd trailhead (Mountain Loop Hwy) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "moderate",
    cell_coverage: "none past the trailhead",
    water_sources: "the lake — treat before drinking",
    seasonal_hazards: ["muddy and rooty", "snow at the lake into early June"],
    description:
      "A short, family-friendly climb through old-growth to a cirque lake beneath Mount Pilchuck's cliffs.",
  },
  {
    id: "wa-016",
    name: "Lake Serene & Bridal Veil Falls",
    region: "Seattle area, WA",
    lat: 47.81,
    drive_min_from_seattle: 65,
    distance_miles: 8.2,
    elevation_gain_ft: 2000,
    route_type: "out-and-back",
    difficulty: "hard",
    features: ["alpine lake", "waterfall", "cliffs"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Lake Serene trailhead (Index) — Northwest Forest Pass required",
    permit: "Northwest Forest Pass",
    typical_crowds: "high",
    cell_coverage: "spotty",
    water_sources: "the falls and lake — treat",
    seasonal_hazards: ["many stairs/steep sections, slick when wet", "snow at the lake into June"],
    description:
      "A side trip to cascading Bridal Veil Falls, then a steep stair-stepped climb to a dramatic lake cupped beneath the sheer north face of Mount Index.",
  },
  {
    id: "wa-017",
    name: "Wallace Falls",
    region: "Seattle area, WA",
    lat: 47.87,
    drive_min_from_seattle: 55,
    distance_miles: 5.6,
    elevation_gain_ft: 1300,
    route_type: "loop",
    difficulty: "moderate",
    features: ["waterfalls", "forest", "river"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Wallace Falls State Park (Gold Bar) — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "very high on weekends",
    cell_coverage: "good lower, spotty up high",
    water_sources: "the river — treat before drinking",
    seasonal_hazards: ["slippery viewpoints near the falls"],
    description:
      "A series of tiered waterfalls along the Wallace River, with viewpoints at the lower, middle, and upper falls. Low elevation keeps it snow-free and good year-round.",
  },
  {
    id: "wa-018",
    name: "Poo Poo Point (Chirico Trail)",
    region: "Seattle area, WA",
    lat: 47.50,
    drive_min_from_seattle: 25,
    distance_miles: 3.8,
    elevation_gain_ft: 1760,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["paragliders", "valley views", "close to city"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Chirico Trail roadside lot (Issaquah) — fills fast on sunny days",
    permit: "none",
    typical_crowds: "very high",
    cell_coverage: "good",
    water_sources: "none",
    seasonal_hazards: ["steep and can be muddy"],
    description:
      "A short, steep climb up Tiger Mountain to a paraglider launch with sweeping views over the Issaquah valley. Close to the city and snow-free almost year-round.",
  },
  {
    id: "wa-019",
    name: "West Tiger 3",
    region: "Seattle area, WA",
    lat: 47.49,
    drive_min_from_seattle: 25,
    distance_miles: 5.2,
    elevation_gain_ft: 2000,
    route_type: "out-and-back",
    difficulty: "moderate",
    features: ["summit", "forest", "conditioning hike", "close to city"],
    dogs: "on-leash",
    kid_friendly: false,
    parking: "Tiger Mountain / High Point trailhead (Issaquah, I-90 exit 20)",
    permit: "none",
    typical_crowds: "very high",
    cell_coverage: "good",
    water_sources: "none",
    seasonal_hazards: ["rooty and muddy after rain"],
    description:
      "The most popular of the Tiger Mountain summits — a steady forested climb that's a go-to conditioning hike, minutes from Seattle and snow-free most of the year.",
  },
  {
    id: "wa-020",
    name: "Twin Falls",
    region: "Seattle area, WA",
    lat: 47.45,
    drive_min_from_seattle: 35,
    distance_miles: 2.6,
    elevation_gain_ft: 500,
    route_type: "out-and-back",
    difficulty: "easy",
    features: ["waterfall", "river", "old-growth"],
    dogs: "on-leash",
    kid_friendly: true,
    parking: "Olallie State Park (North Bend) — Discover Pass required",
    permit: "Discover Pass",
    typical_crowds: "high",
    cell_coverage: "good",
    water_sources: "the river — treat before drinking",
    seasonal_hazards: ["slick boardwalk and stairs near the falls"],
    description:
      "A short, shaded family walk along the South Fork Snoqualmie River to a wooden viewing platform beside a powerful two-tiered waterfall. Low elevation, snow-free, great with kids.",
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
    ...(typeof t.drive_min_from_seattle === "number" && {
      drive_min_from_seattle: t.drive_min_from_seattle,
    }),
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
