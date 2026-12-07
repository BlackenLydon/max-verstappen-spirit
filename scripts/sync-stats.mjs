import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const STATS_PATH = path.join(ROOT, "src", "data", "stats.json");

const F1_DRIVER_URL =
  process.env.F1_DRIVER_URL ?? "https://www.formula1.com/en/drivers/max-verstappen";
const API_BASE = process.env.JOLPICA_BASE ?? "https://api.jolpi.ca/ergast/f1";
const DRIVER_ID = "max_verstappen";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36";
const DRY_RUN = process.argv.includes("--dry-run");
const REQUEST_DELAY_MS = 180;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, { asJson }) {
  let lastError;

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: asJson
            ? "application/json, text/plain, */*"
            : "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
          "Cache-Control": "no-cache",
          Referer: "https://www.formula1.com/",
          "User-Agent": USER_AGENT,
        },
        signal: AbortSignal.timeout(25_000),
      });

      if (!response.ok) {
        const body = await response.text().catch(() => "");
        throw new Error(
          `Request failed (${response.status}) for ${url}: ${body.slice(0, 240)}`,
        );
      }

      return asJson ? response.json() : response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 4) await sleep(900 * attempt * attempt);
    }
  }

  throw lastError;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decodeEntities(value) {
  return value
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .trim();
}

function parseLabeledValue(html, label) {
  const pattern = new RegExp(
    `<dt[^>]*>${escapeRegExp(label)}</dt>\\s*<dd[^>]*>([\\s\\S]*?)</dd>`,
    "i",
  );
  const match = html.match(pattern);
  if (!match) return null;

  return decodeEntities(match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
}

function toNumber(value, label) {
  const parsed = Number(String(value).replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(parsed)) throw new Error(`Could not parse ${label}: ${value}`);
  return parsed;
}

function parsePosition(value) {
  const parsed = Number(String(value).replace(/[^0-9]/g, ""));
  if (!Number.isFinite(parsed) || parsed < 1) {
    throw new Error(`Could not parse championship position: ${value}`);
  }
  return parsed;
}

function assert(condition, message) {
  if (!condition) throw new Error(`Data validation failed: ${message}`);
}

function parseSeasonYear(html) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const match = text.match(/STATISTICS\s+(20\d{2})\s+SEASON/i);
  if (!match) throw new Error("Could not read the current season year from Formula1.com.");
  return Number(match[1]);
}

async function fetchOfficialStats() {
  const html = await fetchWithRetry(F1_DRIVER_URL, { asJson: false });

  const values = {
    starts: parseLabeledValue(html, "Grands Prix Entered"),
    careerPoints: parseLabeledValue(html, "Career Points"),
    highestFinish: parseLabeledValue(html, "Highest Race Finish"),
    podiums: parseLabeledValue(html, "Podiums"),
    poles: parseLabeledValue(html, "Pole Positions"),
    titles: parseLabeledValue(html, "World Championships"),
    racesThisSeason: parseLabeledValue(html, "Grand Prix Races"),
    seasonPosition: parseLabeledValue(html, "Season Position"),
    seasonPoints: parseLabeledValue(html, "Season Points"),
    seasonWins: parseLabeledValue(html, "Grand Prix Wins"),
    seasonPodiums: parseLabeledValue(html, "Grand Prix Podiums"),
    seasonPoles: parseLabeledValue(html, "Grand Prix Poles"),
  };

  const missing = Object.entries(values)
    .filter(([, value]) => value == null)
    .map(([key]) => key);

  assert(!missing.length, `Official driver page is missing: ${missing.join(", ")}`);

  const highestFinishMatch = String(values.highestFinish).match(/x\s*(\d+)/i);
  assert(highestFinishMatch, `Could not read wins from Highest Race Finish: ${values.highestFinish}`);

  return {
    seasonYear: parseSeasonYear(html),
    starts: toNumber(values.starts, "Grands Prix Entered"),
    careerPoints: toNumber(values.careerPoints, "Career Points"),
    wins: Number(highestFinishMatch[1]),
    podiums: toNumber(values.podiums, "Podiums"),
    poles: toNumber(values.poles, "Pole Positions"),
    titles: toNumber(values.titles, "World Championships"),
    racesThisSeason: toNumber(values.racesThisSeason, "Grand Prix Races"),
    seasonPosition: parsePosition(values.seasonPosition),
    seasonPoints: toNumber(values.seasonPoints, "Season Points"),
    seasonWins: toNumber(values.seasonWins, "Grand Prix Wins"),
    seasonPodiums: toNumber(values.seasonPodiums, "Grand Prix Podiums"),
    seasonPoles: toNumber(values.seasonPoles, "Grand Prix Poles"),
  };
}

async function fetchOpenF1Context(seasonYear) {
  const payload = await fetchWithRetry(
    `https://api.openf1.org/v1/sessions?year=${seasonYear}&session_name=Race`,
    { asJson: true },
  );

  const sessions = (Array.isArray(payload) ? payload : [])
    .filter(
      (session) =>
        session.session_name === "Race" &&
        session.is_cancelled !== true &&
        session.date_start,
    )
    .sort((a, b) => new Date(a.date_start) - new Date(b.date_start));

  assert(sessions.length, "OpenF1 schedule is empty.");

  const now = Date.now();
  const completed = sessions.filter(
    (session) => new Date(session.date_end ?? session.date_start).getTime() <= now,
  );

  assert(completed.length, "OpenF1 has no completed race sessions yet.");

  const races = sessions.map((session, index) => ({
    round: String(index + 1),
    raceName: session.location
      ? `${session.location} Grand Prix`
      : `${session.country_name ?? "Grand Prix"} Grand Prix`,
    date: session.date_start.slice(0, 10),
  }));

  return {
    season: seasonYear,
    totalRounds: sessions.length,
    round: completed.length,
    driver: null,
    races,
    sourceLabel: "OpenF1 API",
    sourceUrl: "https://api.openf1.org/",
  };
}

async function fetchCurrentContext(seasonYear) {
  try {
    const [schedulePayload, standingsPayload] = await Promise.all([
      fetchWithRetry(`${API_BASE}/current.json`, { asJson: true }),
      fetchWithRetry(`${API_BASE}/current/driverStandings.json?limit=100`, {
        asJson: true,
      }),
    ]);

    const raceTable = schedulePayload.MRData?.RaceTable;
    const standingsList = standingsPayload.MRData?.StandingsTable?.StandingsLists?.[0];
    const driver = standingsList?.DriverStandings?.find(
      (entry) => entry.Driver?.driverId === DRIVER_ID,
    );

    assert(raceTable?.season && raceTable.Races?.length, "Jolpica season schedule is empty.");
    assert(driver, `Jolpica has no current standings for ${DRIVER_ID}.`);

    const season = Number(raceTable.season);
    const totalRounds = raceTable.Races.length;
    const round = Number(standingsList.round);

    assert(round >= 1 && round <= totalRounds, `Invalid current round: ${round}/${totalRounds}.`);

    return {
      season,
      totalRounds,
      round,
      driver,
      races: raceTable.Races,
      sourceLabel: "Jolpica F1 API",
      sourceUrl: "https://api.jolpi.ca/ergast/f1/",
    };
  } catch (error) {
    console.warn(
      `Jolpica unavailable (${error.message}); falling back to OpenF1 for the race schedule.`,
    );
    return fetchOpenF1Context(seasonYear);
  }
}

function findStat(stats, id) {
  return stats.headlineStats.find((stat) => stat.id === id)?.value ?? 0;
}

function findSecondary(stats, label) {
  return Number(
    stats.secondaryStats
      .find((item) => item.label === label)
      ?.value?.replaceAll(",", "") ?? 0,
  );
}

async function buildNextStats(existing) {
  const official = await fetchOfficialStats();
  const current = await fetchCurrentContext(official.seasonYear);

  assert(
    current.season === official.seasonYear,
    `Season mismatch: official=${official.seasonYear}, schedule=${current.season}.`,
  );

  const completedSeason = current.round >= current.totalRounds;
  const currentPosition = official.seasonPosition;
  const currentChampion =
    completedSeason && currentPosition === 1 && official.titles > 0;

  const existingYears = [...new Set(existing.driver.championships)].sort((a, b) => a - b);
  let championshipYears = existingYears;

  if (official.titles === existingYears.length) {
    championshipYears = existingYears;
  } else if (
    official.titles === existingYears.length + 1 &&
    currentChampion
  ) {
    championshipYears = [...existingYears, current.season].sort((a, b) => a - b);
  } else {
    throw new Error(
      `World title count mismatch: official=${official.titles}, data=${existingYears.length}. ` +
        "Refusing to guess championship years; update src/data/stats.json manually.",
    );
  }

  assert(official.starts > 200, "Career starts look implausibly low.");
  assert(official.wins > 0 && official.wins <= official.starts, "Invalid career wins.");
  assert(official.podiums >= official.wins, "Podiums cannot be lower than wins.");
  assert(official.poles <= official.starts, "Poles cannot exceed starts.");
  assert(official.careerPoints > 0, "Career points must be positive.");
  assert(official.seasonPoints >= 0, "Current season points cannot be negative.");
  assert(official.seasonPodiums >= official.seasonWins, "Current podiums < current wins.");

  const lastRace =
    current.races.find((race) => Number(race.round) === current.round) ??
    current.races
      .filter((race) => race.date <= new Date().toISOString().slice(0, 10))
      .at(-1) ??
    current.races.at(-1);

  assert(lastRace?.date, "Latest race date is missing.");

  const oldWins = findStat(existing, "wins");
  const oldPoles = findStat(existing, "poles");
  const oldPodiums = findStat(existing, "podiums");
  const oldTitles = findStat(existing, "titles");
  const oldStarts = findSecondary(existing, "参赛场次");

  const regressions = [
    ["starts", official.starts, oldStarts],
    ["wins", official.wins, oldWins],
    ["poles", official.poles, oldPoles],
    ["podiums", official.podiums, oldPodiums],
    ["world titles", official.titles, oldTitles],
  ].filter(([, next, previous]) => previous > 0 && next < previous);

  if (regressions.length) {
    const summary = regressions
      .map(([label, next, previous]) => `${label}: ${previous} -> ${next}`)
      .join(", ");
    throw new Error(
      `Refusing to write a stat regression (${summary}). Check the official source.`,
    );
  }

  const nextStats = structuredClone(existing);
  nextStats.driver.championships = championshipYears;
  nextStats.lastUpdated = lastRace.date;
  nextStats.lastUpdatedLabel = completedSeason
    ? `${current.season} 赛季收官后 · 自动同步`
    : `数据截至 ${current.season} 赛季第 ${current.round} 站后 · 自动同步`;

  nextStats.headlineStats = nextStats.headlineStats.map((stat) => {
    const values = {
      titles: { value: championshipYears.length, detail: championshipYears.join(" · ") },
      wins: { value: official.wins, detail: "F1 生涯分站胜场" },
      poles: { value: official.poles, detail: "单圈速度的硬通货" },
      podiums: { value: official.podiums, detail: "把高峰变成日常" },
    };
    return { ...stat, ...(values[stat.id] ?? {}) };
  });

  nextStats.secondaryStats = nextStats.secondaryStats.map((item) => {
    if (item.label === "参赛场次") return { ...item, value: String(official.starts) };
    if (item.label === "生涯积分") {
      return { ...item, value: official.careerPoints.toFixed(1) };
    }
    if (item.label.endsWith("赛季排名")) {
      return {
        ...item,
        label: `${current.season} 赛季排名`,
        labelEn: `${current.season} Position`,
        value: `P${currentPosition}`,
      };
    }
    if (item.label.endsWith("赛季积分")) {
      return {
        ...item,
        label: `${current.season} 赛季积分`,
        labelEn: `${current.season} Points`,
        value: String(official.seasonPoints),
      };
    }
    return item;
  });

  nextStats.currentSeason = {
    year: current.season,
    roundsCompleted: current.round,
    totalRounds: current.totalRounds,
    wins: official.seasonWins,
    podiums: official.seasonPodiums,
    poles: official.seasonPoles,
    points: official.seasonPoints,
    position: `P${currentPosition}`,
  };

  nextStats.sync = {
    enabled: true,
    source: `Formula1.com + ${current.sourceLabel}`,
    sourceUrl: F1_DRIVER_URL,
    scheduleSourceUrl: current.sourceUrl,
    season: current.season,
    round: current.round,
    totalRounds: current.totalRounds,
    lastRace: lastRace.raceName,
  };

  const officialSource = {
    label: "Formula 1 — Max Verstappen driver profile",
    url: F1_DRIVER_URL,
  };
  const scheduleSource = {
    label: `${current.sourceLabel} — race schedule`,
    url: current.sourceUrl,
  };
  const scheduleUrls = ["https://api.jolpi.ca/ergast/f1/", "https://api.openf1.org/"];

  nextStats.sources = [
    officialSource,
    scheduleSource,
    ...nextStats.sources.filter(
      (source) =>
        source.url !== officialSource.url && !scheduleUrls.includes(source.url),
    ),
  ];

  return {
    nextStats,
    summary: {
      season: current.season,
      round: `${current.round}/${current.totalRounds}`,
      lastRace: `${lastRace.raceName} (${lastRace.date})`,
      starts: official.starts,
      wins: official.wins,
      poles: official.poles,
      podiums: official.podiums,
      titles: championshipYears.join(", "),
      careerPoints: official.careerPoints.toFixed(1),
      current: {
        position: `P${currentPosition}`,
        points: official.seasonPoints,
        wins: official.seasonWins,
        podiums: official.seasonPodiums,
        poles: official.seasonPoles,
      },
    },
  };
}

async function main() {
  const existing = JSON.parse(await fs.readFile(STATS_PATH, "utf8"));
  const { nextStats, summary } = await buildNextStats(existing);
  const currentJson = `${JSON.stringify(existing, null, 2)}\n`;
  const nextJson = `${JSON.stringify(nextStats, null, 2)}\n`;
  const changed = currentJson !== nextJson;

  console.log(JSON.stringify(summary, null, 2));

  if (!changed) {
    console.log("No data changes. Nothing to write.");
    return;
  }

  if (DRY_RUN) {
    console.log("Dry run enabled. stats.json was not written.");
    return;
  }

  await fs.writeFile(STATS_PATH, nextJson, "utf8");
  console.log(`Updated ${path.relative(ROOT, STATS_PATH)}.`);
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
