/**
 * Saved Unrivaled snapshot for Whistle.
 *
 * Facts were copied from public pages and releases on December 27, 2026.
 * Season 3 had not tipped off. Nothing here is a live score.
 * Whistle is not affiliated with Unrivaled.
 */

export const UNRIVALED_SNAPSHOT_DATE = "December 27, 2026";
export const UNRIVALED_SNAPSHOT_ISO = "2026-12-27";

export const UNRIVALED_SOURCES = {
  home: "https://www.unrivaled.basketball/",
  clubs: "https://www.unrivaled.basketball/clubs",
  players: "https://www.unrivaled.basketball/players",
  schedule: "https://www.unrivaled.basketball/schedule?season=2027",
  standings: "https://www.unrivaled.basketball/standings",
  stats: "https://www.unrivaled.basketball/stats",
  records: "https://www.unrivaled.basketball/records",
  rostersNews:
    "https://www.unrivaled.basketball/news/unrivaled-announces-2027-club-rosters-j51bz0hxvcux",
  scheduleNews:
    "https://www.unrivaled.basketball/news/unrivaled-reveals-season-three-matchups-and-clubs-competing-in-tour-stops-ftugcxnvnpa7",
  season3News:
    "https://www.unrivaled.basketball/news/season-3-of-unrivaled-everything-you-need-to-know-o4gbj52gy6xi",
  poolNews:
    "https://www.unrivaled.basketball/news/unrivaled-announces-its-six-player-pool-athletes-ahead-of-season-three-nk01ndis31ga",
  championship:
    "https://www.unrivaled.basketball/game/jx1ocoygd5a4/recap",
  espnRules:
    "https://www.espn.com/wnba/story/_/id/43418984/unrivaled-2025-3-3-rules-teams-rosters-women-pro-basketball-season-debut",
  apRules:
    "https://apnews.com/article/unrivaled-wnba-womens-basketball-f44692360394028ff7416264a250f702",
  about: "https://checkout.unrivaled.basketball/pages/contact",
  sportsdb: "https://www.thesportsdb.com/league/5622-unrivaled-basketball",
} as const;

export type ClubSlug =
  | "breeze"
  | "hive"
  | "laces"
  | "lunar-owls"
  | "mist"
  | "phantom"
  | "rose"
  | "vinyl";

export type UnrivaledPlayer = {
  name: string;
  position: "G" | "W" | "F" | "—";
  height: string;
};

export type UnrivaledClub = {
  slug: ClubSlug;
  name: string;
  shortName: string;
  coach: string;
  officialPath: string;
  season2026: { wins: number; losses: number; place: number };
  leaders2026: { points: string; rebounds: string; assists: string };
  roster: UnrivaledPlayer[];
};

export type UnrivaledGame = {
  id: string;
  date: string;
  timeEt: string | null;
  first: ClubSlug;
  second: ClubSlug;
  venue: string;
  city: string;
  note?: string;
  tourStop?: boolean;
};

export const CLUBS: UnrivaledClub[] = [
  {
    slug: "breeze",
    name: "Breeze BC",
    shortName: "Breeze",
    coach: "Jarell Christian",
    officialPath: "https://www.unrivaled.basketball/breeze",
    season2026: { wins: 6, losses: 8, place: 5 },
    leaders2026: {
      points: "Paige Bueckers 22.1",
      rebounds: "Dominique Malonga 9.4",
      assists: "Paige Bueckers 5.5",
    },
    roster: [
      { name: "Monique Billings", position: "F", height: "6-4" },
      { name: "Paige Bueckers", position: "G", height: "6-0" },
      { name: "DiJonai Carrington", position: "W", height: "5-11" },
      { name: "Kaitlyn Chen", position: "G", height: "5-9" },
      { name: "Kahleah Copper", position: "W", height: "6-1" },
      { name: "Dominique Malonga", position: "F", height: "6-6" },
    ],
  },
  {
    slug: "hive",
    name: "Hive BC",
    shortName: "Hive",
    coach: "Barb Turner",
    officialPath: "https://www.unrivaled.basketball/hive",
    season2026: { wins: 4, losses: 10, place: 8 },
    leaders2026: {
      points: "Kelsey Mitchell 17.8",
      rebounds: "Monique Billings 10.9",
      assists: "Sonia Citron 3.1",
    },
    roster: [
      { name: "Cameron Brink", position: "F", height: "6-4" },
      { name: "Rae Burrell", position: "W", height: "6-2" },
      { name: "Sonia Citron", position: "W", height: "6-1" },
      { name: "Natisha Hiedeman", position: "G", height: "5-8" },
      { name: "Naz Hillmon", position: "F", height: "6-2" },
      { name: "Olivia Miles", position: "G", height: "5-10" },
    ],
  },
  {
    slug: "laces",
    name: "Laces BC",
    shortName: "Laces",
    coach: "Andrew Wade",
    officialPath: "https://www.unrivaled.basketball/laces",
    season2026: { wins: 10, losses: 4, place: 3 },
    leaders2026: {
      points: "Brittney Sykes 20.3",
      rebounds: "Alyssa Thomas 7.9",
      assists: "Alyssa Thomas 3.4",
    },
    roster: [
      { name: "Marine Johannès", position: "G", height: "5-10" },
      { name: "Satou Sabally", position: "W", height: "6-4" },
      { name: "Jessica Shepard", position: "F", height: "6-4" },
      { name: "Maddy Siegrist", position: "W", height: "6-2" },
      { name: "Gabby Williams", position: "W", height: "5-11" },
      { name: "Jackie Young", position: "G", height: "6-0" },
    ],
  },
  {
    slug: "lunar-owls",
    name: "Lunar Owls BC",
    shortName: "Lunar Owls",
    coach: "Pokey Chatman",
    officialPath: "https://www.unrivaled.basketball/lunar-owls",
    season2026: { wins: 4, losses: 10, place: 7 },
    leaders2026: {
      points: "Marina Mabrey 25.3",
      rebounds: "Aaliyah Edwards 12.4",
      assists: "Marina Mabrey 4.8",
    },
    roster: [
      { name: "Napheesa Collier", position: "F", height: "6-1" },
      { name: "Skylar Diggins", position: "G", height: "5-9" },
      { name: "Temi Fágbénlé", position: "F", height: "6-4" },
      { name: "Marina Mabrey", position: "W", height: "5-11" },
      { name: "Sydney Taylor", position: "G", height: "5-9" },
      { name: "Courtney Williams", position: "G", height: "5-8" },
    ],
  },
  {
    slug: "mist",
    name: "Mist BC",
    shortName: "Mist",
    coach: "Zach O'Brien",
    officialPath: "https://www.unrivaled.basketball/mist",
    season2026: { wins: 10, losses: 4, place: 2 },
    leaders2026: {
      points: "Allisha Gray 21.8",
      rebounds: "Breanna Stewart 9.1",
      assists: "Veronica Burton 4.6",
    },
    roster: [
      { name: "Veronica Burton", position: "G", height: "5-9" },
      { name: "Bridget Carleton", position: "W", height: "6-2" },
      { name: "Isabelle Harrison", position: "F", height: "6-5" },
      { name: "Arike Ogunbowale", position: "W", height: "5-8" },
      { name: "Kiki Rice", position: "G", height: "5-11" },
      { name: "Breanna Stewart", position: "F", height: "6-4" },
    ],
  },
  {
    slug: "phantom",
    name: "Phantom BC",
    shortName: "Phantom",
    coach: "Roneeka Hodges",
    officialPath: "https://www.unrivaled.basketball/phantom",
    season2026: { wins: 11, losses: 3, place: 1 },
    leaders2026: {
      points: "Kelsey Plum 22.6",
      rebounds: "Aliyah Boston 9.7",
      assists: "Kelsey Plum 5.0",
    },
    roster: [
      { name: "Natasha Cloud", position: "G", height: "5-10" },
      { name: "Aaliyah Edwards", position: "F", height: "6-3" },
      { name: "Tiffany Hayes", position: "G", height: "5-10" },
      { name: "Kayla McBride", position: "W", height: "5-11" },
      { name: "Kelsey Plum", position: "G", height: "5-8" },
      { name: "Li Yueru", position: "F", height: "6-7" },
    ],
  },
  {
    slug: "rose",
    name: "Rose BC",
    shortName: "Rose",
    coach: "Nola Henry",
    officialPath: "https://www.unrivaled.basketball/rose",
    season2026: { wins: 6, losses: 8, place: 4 },
    leaders2026: {
      points: "Chelsea Gray 24.2",
      rebounds: "Shakira Austin 8.5",
      assists: "Chelsea Gray 6.1",
    },
    roster: [
      { name: "Shakira Austin", position: "F", height: "6-5" },
      { name: "Chelsea Gray", position: "G", height: "5-11" },
      { name: "Lexie Hull", position: "W", height: "6-1" },
      { name: "Aziaha James", position: "G", height: "5-10" },
      { name: "Brittney Sykes", position: "W", height: "5-9" },
      { name: "Kayla Thornton", position: "F", height: "6-1" },
    ],
  },
  {
    slug: "vinyl",
    name: "Vinyl BC",
    shortName: "Vinyl",
    coach: "Teresa Weatherspoon",
    officialPath: "https://www.unrivaled.basketball/vinyl",
    season2026: { wins: 5, losses: 9, place: 6 },
    leaders2026: {
      points: "Dearica Hamby 17.1",
      rebounds: "Dearica Hamby 8.1",
      assists: "Courtney Williams 4.0",
    },
    roster: [
      { name: "Jordin Canada", position: "G", height: "5-6" },
      { name: "Allisha Gray", position: "G", height: "6-0" },
      { name: "Dearica Hamby", position: "F", height: "6-3" },
      { name: "Rhyne Howard", position: "W", height: "6-2" },
      { name: "Flau'jae Johnson", position: "W", height: "5-10" },
      { name: "Aneesah Morrow", position: "F", height: "6-1" },
    ],
  },
];

export const PLAYER_POOL: UnrivaledPlayer[] = [
  { name: "Kaila Charles", position: "—", height: "6-1" },
  { name: "Brittney Griner", position: "F", height: "6-9" },
  { name: "Gabriela Jaquez", position: "—", height: "6-0" },
  { name: "Raven Johnson", position: "—", height: "5-8" },
  { name: "Ta'Niya Latson", position: "—", height: "5-8" },
  { name: "Olivia Nelson-Ododa", position: "—", height: "6-5" },
];

export const STANDINGS_2026 = [
  { slug: "phantom" as ClubSlug, wins: 11, losses: 3, pct: ".786", gb: "0.0", pf: 1027, pa: 931, diff: 96, streak: "W7", note: "Playoffs" },
  { slug: "mist" as ClubSlug, wins: 10, losses: 4, pct: ".714", gb: "1.0", pf: 1088, pa: 979, diff: 109, streak: "W4", note: "Playoffs" },
  { slug: "laces" as ClubSlug, wins: 10, losses: 4, pct: ".714", gb: "1.0", pf: 984, pa: 907, diff: 77, streak: "W1", note: "Playoffs" },
  { slug: "rose" as ClubSlug, wins: 6, losses: 8, pct: ".429", gb: "5.0", pf: 1003, pa: 1047, diff: -44, streak: "L1", note: "Playoffs" },
  { slug: "breeze" as ClubSlug, wins: 6, losses: 8, pct: ".429", gb: "5.0", pf: 989, pa: 974, diff: 15, streak: "L2", note: "Playoffs" },
  { slug: "vinyl" as ClubSlug, wins: 5, losses: 9, pct: ".357", gb: "6.0", pf: 952, pa: 982, diff: -30, streak: "L1", note: "Playoffs" },
  { slug: "lunar-owls" as ClubSlug, wins: 4, losses: 10, pct: ".286", gb: "7.0", pf: 968, pa: 1059, diff: -91, streak: "W1", note: "Eliminated" },
  { slug: "hive" as ClubSlug, wins: 4, losses: 10, pct: ".286", gb: "7.0", pf: 935, pa: 1067, diff: -132, streak: "L2", note: "Eliminated" },
];

export const LEADERS_2026 = {
  points: [
    { name: "Marina Mabrey", club: "Lunar Owls", value: "25.3" },
    { name: "Chelsea Gray", club: "Rose", value: "24.2" },
    { name: "Kelsey Plum", club: "Phantom", value: "22.6" },
    { name: "Paige Bueckers", club: "Breeze", value: "22.1" },
    { name: "Allisha Gray", club: "Mist", value: "21.8" },
  ],
  rebounds: [
    { name: "Aaliyah Edwards", club: "Lunar Owls", value: "12.4" },
    { name: "Monique Billings", club: "Hive", value: "10.9" },
    { name: "Aliyah Boston", club: "Phantom", value: "9.7" },
    { name: "Dominique Malonga", club: "Breeze", value: "9.4" },
    { name: "Breanna Stewart", club: "Mist", value: "9.1" },
  ],
  assists: [
    { name: "Chelsea Gray", club: "Rose", value: "6.1" },
    { name: "Paige Bueckers", club: "Breeze", value: "5.5" },
    { name: "Kelsey Plum", club: "Phantom", value: "5.0" },
    { name: "Marina Mabrey", club: "Lunar Owls", value: "4.8" },
    { name: "Veronica Burton", club: "Mist", value: "4.6" },
  ],
};

function g(
  id: string,
  date: string,
  timeEt: string | null,
  first: ClubSlug,
  second: ClubSlug,
  venue: string,
  city: string,
  extra: { note?: string; tourStop?: boolean } = {},
): UnrivaledGame {
  return { id, date, timeEt, first, second, venue, city, ...extra };
}

/** Season 3 regular-season games from the official 2027 schedule. Club order matches that page. */
export const SCHEDULE_2027: UnrivaledGame[] = [
  g("2027-01-08-phantom-mist", "2027-01-08", "7:00 PM ET", "phantom", "mist", "TD Garden", "Boston, MA", { tourStop: true, note: "Boston is Unrivaled" }),
  g("2027-01-08-vinyl-breeze", "2027-01-08", "8:30 PM ET", "vinyl", "breeze", "TD Garden", "Boston, MA", { tourStop: true, note: "Boston is Unrivaled" }),
  g("2027-01-08-rose-owls", "2027-01-08", "10:00 PM ET", "rose", "lunar-owls", "Intuit Dome", "Inglewood, CA", { tourStop: true, note: "Los Angeles is Unrivaled" }),
  g("2027-01-08-hive-laces", "2027-01-08", "11:30 PM ET", "hive", "laces", "Intuit Dome", "Inglewood, CA", { tourStop: true, note: "Los Angeles is Unrivaled" }),
  g("2027-01-11-mist-breeze", "2027-01-11", "7:00 PM ET", "mist", "breeze", "Little Caesars Arena", "Detroit, MI", { tourStop: true, note: "Detroit is Unrivaled" }),
  g("2027-01-11-vinyl-phantom", "2027-01-11", "8:30 PM ET", "vinyl", "phantom", "Little Caesars Arena", "Detroit, MI", { tourStop: true, note: "Detroit is Unrivaled" }),
  g("2027-01-11-hive-rose", "2027-01-11", "10:00 PM ET", "hive", "rose", "Chase Center", "San Francisco, CA", { tourStop: true, note: "San Francisco is Unrivaled" }),
  g("2027-01-11-laces-owls", "2027-01-11", "11:30 PM ET", "laces", "lunar-owls", "Chase Center", "San Francisco, CA", { tourStop: true, note: "San Francisco is Unrivaled" }),
  g("2027-01-19-vinyl-mist", "2027-01-19", "7:30 PM ET", "vinyl", "mist", "Sephora Arena", "Miami, FL", { note: "Mist banner presentation" }),
  g("2027-01-19-owls-hive", "2027-01-19", "9:00 PM ET", "lunar-owls", "hive", "Sephora Arena", "Miami, FL", { note: "Mist banner presentation" }),
  g("2027-01-20-rose-laces", "2027-01-20", "7:30 PM ET", "rose", "laces", "Sephora Arena", "Miami, FL", { note: "Mist Club Night" }),
  g("2027-01-20-breeze-phantom", "2027-01-20", "9:00 PM ET", "breeze", "phantom", "Sephora Arena", "Miami, FL", { note: "Mist Club Night" }),
  g("2027-01-22-owls-breeze", "2027-01-22", "7:30 PM ET", "lunar-owls", "breeze", "Barclays Center", "Brooklyn, NY", { tourStop: true, note: "New York is Unrivaled" }),
  g("2027-01-22-hive-mist", "2027-01-22", "9:00 PM ET", "hive", "mist", "Barclays Center", "Brooklyn, NY", { tourStop: true, note: "New York is Unrivaled" }),
  g("2027-01-23-laces-vinyl", "2027-01-23", "8:00 PM ET", "laces", "vinyl", "Sephora Arena", "Miami, FL"),
  g("2027-01-23-rose-phantom", "2027-01-23", "9:30 PM ET", "rose", "phantom", "Sephora Arena", "Miami, FL"),
  g("2027-01-24-mist-owls", "2027-01-24", "2:00 PM ET", "mist", "lunar-owls", "Target Center", "Minneapolis, MN", { tourStop: true, note: "Minny is Unrivaled" }),
  g("2027-01-24-breeze-hive", "2027-01-24", "3:30 PM ET", "breeze", "hive", "Target Center", "Minneapolis, MN", { tourStop: true, note: "Minny is Unrivaled" }),
  g("2027-01-26-phantom-laces", "2027-01-26", "7:30 PM ET", "phantom", "laces", "Sephora Arena", "Miami, FL"),
  g("2027-01-26-rose-vinyl", "2027-01-26", "9:00 PM ET", "rose", "vinyl", "Sephora Arena", "Miami, FL"),
  g("2027-01-29-hive-vinyl", "2027-01-29", "7:30 PM ET", "hive", "vinyl", "Sephora Arena", "Miami, FL"),
  g("2027-01-29-owls-phantom", "2027-01-29", "9:00 PM ET", "lunar-owls", "phantom", "Sephora Arena", "Miami, FL"),
  g("2027-01-30-laces-mist", "2027-01-30", "8:00 PM ET", "laces", "mist", "Sephora Arena", "Miami, FL", { note: "Hive Club Night" }),
  g("2027-01-30-breeze-rose", "2027-01-30", "9:30 PM ET", "breeze", "rose", "Sephora Arena", "Miami, FL", { note: "Hive Club Night" }),
  g("2027-01-31-phantom-hive", "2027-01-31", "8:00 PM ET", "phantom", "hive", "Sephora Arena", "Miami, FL", { note: "Rose Club Night" }),
  g("2027-01-31-vinyl-owls", "2027-01-31", "9:30 PM ET", "vinyl", "lunar-owls", "Sephora Arena", "Miami, FL", { note: "Rose Club Night" }),
  g("2027-02-01-laces-breeze", "2027-02-01", "7:30 PM ET", "laces", "breeze", "Sephora Arena", "Miami, FL", { note: "Phantom Club Night" }),
  g("2027-02-01-rose-mist", "2027-02-01", "9:00 PM ET", "rose", "mist", "Sephora Arena", "Miami, FL", { note: "Phantom Club Night" }),
  g("2027-02-05-laces-hive", "2027-02-05", "7:30 PM ET", "laces", "hive", "Sephora Arena", "Miami, FL"),
  g("2027-02-05-breeze-owls", "2027-02-05", "9:00 PM ET", "breeze", "lunar-owls", "Sephora Arena", "Miami, FL"),
  g("2027-02-06-mist-vinyl", "2027-02-06", "8:00 PM ET", "mist", "vinyl", "Sephora Arena", "Miami, FL"),
  g("2027-02-06-phantom-rose", "2027-02-06", "9:30 PM ET", "phantom", "rose", "Sephora Arena", "Miami, FL"),
  g("2027-02-07-hive-breeze", "2027-02-07", "8:00 PM ET", "hive", "breeze", "Sephora Arena", "Miami, FL", { note: "Vinyl Club Night" }),
  g("2027-02-07-owls-laces", "2027-02-07", "9:30 PM ET", "lunar-owls", "laces", "Sephora Arena", "Miami, FL", { note: "Vinyl Club Night" }),
  g("2027-02-08-mist-phantom", "2027-02-08", "7:30 PM ET", "mist", "phantom", "Sephora Arena", "Miami, FL", { note: "Breeze Club Night" }),
  g("2027-02-08-vinyl-rose", "2027-02-08", "9:00 PM ET", "vinyl", "rose", "Sephora Arena", "Miami, FL", { note: "Breeze Club Night" }),
  g("2027-02-12-phantom-breeze", "2027-02-12", "7:30 PM ET", "phantom", "breeze", "Toyota Center", "Houston, TX", { tourStop: true, note: "Houston is Unrivaled" }),
  g("2027-02-12-vinyl-laces", "2027-02-12", "9:00 PM ET", "vinyl", "laces", "Toyota Center", "Houston, TX", { tourStop: true, note: "Houston is Unrivaled" }),
  g("2027-02-13-rose-hive", "2027-02-13", "8:00 PM ET", "rose", "hive", "Sephora Arena", "Miami, FL"),
  g("2027-02-13-owls-mist", "2027-02-13", "9:30 PM ET", "lunar-owls", "mist", "Sephora Arena", "Miami, FL"),
  g("2027-02-15-phantom-vinyl", "2027-02-15", "7:30 PM ET", "phantom", "vinyl", "Xfinity Mobile Arena", "Philadelphia, PA", { tourStop: true, note: "Philly is Unrivaled" }),
  g("2027-02-15-breeze-laces", "2027-02-15", "9:00 PM ET", "breeze", "laces", "Xfinity Mobile Arena", "Philadelphia, PA", { tourStop: true, note: "Philly is Unrivaled" }),
  g("2027-02-23-owls-rose", "2027-02-23", "8:00 PM ET", "lunar-owls", "rose", "Sephora Arena", "Miami, FL", { note: "Ally Fan Appreciation Night" }),
  g("2027-02-23-mist-hive", "2027-02-23", "9:30 PM ET", "mist", "hive", "Sephora Arena", "Miami, FL", { note: "Ally Fan Appreciation Night" }),
  g("2027-02-26-phantom-owls", "2027-02-26", "7:30 PM ET", "phantom", "lunar-owls", "Sephora Arena", "Miami, FL", { note: "Allyship Weekend" }),
  g("2027-02-26-vinyl-hive", "2027-02-26", "9:00 PM ET", "vinyl", "hive", "Sephora Arena", "Miami, FL", { note: "Allyship Weekend" }),
  g("2027-02-27-laces-rose", "2027-02-27", "5:00 PM ET", "laces", "rose", "Sephora Arena", "Miami, FL", { note: "Allyship Weekend" }),
  g("2027-02-27-breeze-mist", "2027-02-27", "6:30 PM ET", "breeze", "mist", "Sephora Arena", "Miami, FL", { note: "Allyship Weekend" }),
  g("2027-02-28-owls-vinyl", "2027-02-28", "8:00 PM ET", "lunar-owls", "vinyl", "Sephora Arena", "Miami, FL", { note: "Laces Club Night" }),
  g("2027-02-28-hive-phantom", "2027-02-28", "9:30 PM ET", "hive", "phantom", "Sephora Arena", "Miami, FL", { note: "Laces Club Night" }),
  g("2027-03-01-rose-breeze", "2027-03-01", "7:30 PM ET", "rose", "breeze", "Sephora Arena", "Miami, FL", { note: "Lunar Owls Club Night" }),
  g("2027-03-01-mist-laces", "2027-03-01", "9:00 PM ET", "mist", "laces", "Sephora Arena", "Miami, FL", { note: "Lunar Owls Club Night" }),
  g("2027-03-05-breeze-vinyl", "2027-03-05", null, "breeze", "vinyl", "Sephora Arena", "Miami, FL", { note: "305 Day · time set closer to the night" }),
  g("2027-03-05-hive-owls", "2027-03-05", null, "hive", "lunar-owls", "Sephora Arena", "Miami, FL", { note: "305 Day · time set closer to the night" }),
  g("2027-03-05-laces-phantom", "2027-03-05", null, "laces", "phantom", "Sephora Arena", "Miami, FL", { note: "305 Day · time set closer to the night" }),
  g("2027-03-05-mist-rose", "2027-03-05", null, "mist", "rose", "Sephora Arena", "Miami, FL", { note: "305 Day · time set closer to the night" }),
];

export const CHAMPIONSHIP_2026 = {
  date: "March 4, 2026",
  venue: "Sephora Arena, Miami",
  winner: "mist" as ClubSlug,
  loser: "phantom" as ClubSlug,
  winnerScore: 80,
  loserScore: 74,
  winnerRecord: "10-4",
  loserRecord: "11-3",
  periods: [
    { label: "1st", mist: 24, phantom: 24 },
    { label: "2nd", mist: 19, phantom: 19 },
    { label: "3rd", mist: 25, phantom: 19 },
    { label: "4th", mist: 12, phantom: 12 },
  ],
  afterThree: { mist: 68, phantom: 62 },
  winningScore: 79,
  gameWinner: "Breanna Stewart, two-point free throw",
  mvp: "Breanna Stewart, 32 points on 11-of-15 shooting",
  recap:
    "Mist BC beat Phantom BC 80–74 for the 2026 title. Kelsey Plum scored 40 for Phantom. After three quarters Mist led 68–62, so the winning score was 79. Stewart sealed it with a free throw.",
};

export const HISTORY = {
  founded: "2023",
  founders: "Napheesa Collier and Breanna Stewart",
  firstSeason: 2025,
  champions: [
    { year: 2025, club: "Rose BC", score: "62–54 over Vinyl BC", date: "March 17, 2025", mvp: "Chelsea Gray" },
    { year: 2026, club: "Mist BC", score: "80–74 over Phantom BC", date: "March 4, 2026", mvp: "Breanna Stewart" },
  ],
  awards: [
    { award: "Most Valuable Player", y2025: "Napheesa Collier, Lunar Owls", y2026: "Chelsea Gray, Rose" },
    { award: "Championship MVP", y2025: "Chelsea Gray, Rose", y2026: "Breanna Stewart, Mist" },
    { award: "Defensive Player of the Year", y2025: "Angel Reese, Rose", y2026: "Aliyah Boston, Phantom" },
    { award: "1-on-1 champion", y2025: "Napheesa Collier, Lunar Owls", y2026: "Chelsea Gray, Rose" },
  ],
  marks: [
    { mark: "47 points in a game", who: "Marina Mabrey vs. Rose BC, Jan 30, 2026" },
    { mark: "21 rebounds in a game", who: "Angel Reese vs. Lunar Owls BC, Feb 21, 2025" },
    { mark: "40 points in a playoff game", who: "Kelsey Plum vs. Mist BC, 2026 championship" },
    { mark: "95 club points in a game", who: "Mist BC vs. Breeze BC, Feb 23, 2026" },
  ],
};

export const CLUB_BY_SLUG = new Map(CLUBS.map((club) => [club.slug, club]));

export function clubBySlug(slug: string): UnrivaledClub | undefined {
  return CLUB_BY_SLUG.get(slug as ClubSlug);
}

export function clubName(slug: ClubSlug): string {
  return CLUB_BY_SLUG.get(slug)?.shortName ?? slug;
}
