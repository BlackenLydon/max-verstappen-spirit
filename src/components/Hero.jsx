import { ArrowDown, ArrowUpRight } from "lucide-react";
import DailyMentality from "./DailyMentality";
import StatsCard from "./StatsCard";
import { Reveal } from "./ui";

function TelemetryBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="carbon-surface absolute inset-0" />
      <div className="grid-lines absolute inset-0 opacity-35" />
      <div className="hero-glow absolute inset-0" />
      <div className="noise-overlay absolute inset-0" />

      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[240px] w-full opacity-50 sm:h-[300px]"
        fill="none"
      >
        <defs>
          <linearGradient id="trace-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E41FF" stopOpacity="0" />
            <stop offset="42%" stopColor="#FF6B00" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 300 L110 300 L160 285 L220 292 L300 240 L370 252 L430 210 L520 228 L590 160 L640 170 L710 132 L780 156 L850 118 L930 140 L1000 88 L1080 104 L1140 78 L1220 92 L1290 48 L1360 58 L1440 34"
          stroke="rgba(156,163,175,0.18)"
          strokeWidth="1"
        />
        <path
          d="M0 300 L110 300 L160 285 L220 292 L300 240 L370 252 L430 210 L520 228 L590 160 L640 170 L710 132 L780 156 L850 118 L930 140 L1000 88 L1080 104 L1140 78 L1220 92 L1290 48 L1360 58 L1440 34"
          stroke="url(#trace-gradient)"
          strokeWidth="1.5"
          className="hero-telemetry-line"
        />
        <path
          d="M0 330 L1440 330"
          stroke="rgba(35,41,58,0.8)"
          strokeDasharray="2 8"
        />
        <path
          d="M0 250 L1440 250"
          stroke="rgba(35,41,58,0.48)"
          strokeDasharray="2 12"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-carbon to-transparent" />
    </div>
  );
}

export default function Hero({ stats, site, quotes }) {
  const { hero } = site;
  const telemetrySection = site.sections.telemetry;
  const worldTitles = stats.headlineStats.find((item) => item.id === "titles");
  const nameParts = stats.driver.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");
  const siteMark = site.name.split(" ").at(-1).toUpperCase();
  const championshipYears = stats.driver.championships;
  const titleYears =
    championshipYears.length > 1
      ? `${championshipYears[0]}—${championshipYears.at(-1)}`
      : String(championshipYears[0] ?? "");
  const seasonStatus = `${stats.currentSeason.year} SEASON / ROUND ${stats.currentSeason.roundsCompleted}`;

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-8 pt-[88px] sm:pt-[96px]"
      aria-labelledby="hero-title"
    >
      <TelemetryBackdrop />

      <div className="section-shell relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line/80 pb-3">
            <div className="flex items-center gap-3">
              <span className="live-dot" aria-hidden="true" />
              <span className="eyebrow text-ink">{hero.liveLabel}</span>
              <span className="mono text-[9px] tracking-[0.1em] text-dim">
                {seasonStatus}
              </span>
            </div>
            <div className="mono flex items-center gap-2 text-[9px] tracking-[0.1em] text-dim">
              <span className="text-orange">DRIVER {hero.driverCode}</span>
              <span className="h-3 w-px bg-line-strong" />
              <span>{stats.driver.team.toUpperCase()}</span>
            </div>
          </div>
        </Reveal>

        <div className="grid items-stretch gap-8 pb-6 pt-5 lg:grid-cols-[minmax(0,1.24fr)_minmax(310px,0.76fr)] lg:gap-10 lg:pb-7 lg:pt-6">
          <div className="flex min-w-0 flex-col">
            <div>
              <Reveal delay={60}>
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-orange" aria-hidden="true" />
                  <p className="eyebrow text-muted">{hero.eyebrow}</p>
                </div>
                <p className="mt-3 font-mono text-[10px] tracking-[0.24em] text-dim">
                  {hero.kicker}
                </p>
              </Reveal>

              <Reveal delay={110}>
                <h1 id="hero-title" className="hero-title mt-3">
                  <span className="block text-ink">{firstName}</span>
                  <span className="block text-orange">{lastName}</span>
                  <span className="display-outline mt-1.5 block text-[0.47em] leading-none tracking-[0.02em]">
                    {siteMark}
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={170}>
                <div className="mt-5 flex items-center gap-3">
                  <span className="mono text-[9px] tracking-[0.16em] text-orange">
                    {site.number}
                  </span>
                  <span
                    className="h-px w-10 bg-line-strong"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium tracking-[0.22em] text-muted">
                    {site.nameZh}
                  </span>
                </div>

                <p className="mt-3.5 max-w-[39rem] text-[13px] leading-[1.8] text-muted sm:text-[14px]">
                  {hero.lede}
                </p>
              </Reveal>

              <Reveal delay={230}>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <a href="#iconic-drives" className="btn-primary">
                    <span>{hero.primaryCta}</span>
                    <ArrowDown aria-hidden="true" size={14} />
                  </a>
                  <a href="#mentality" className="btn-ghost">
                    <span>{hero.secondaryCta}</span>
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={160} className="relative">
            <div className="portrait-frame h-[340px] sm:h-[400px] lg:h-full lg:min-h-[430px]">
              <img
                src="/images/max-portrait.jpg"
                alt={`${stats.driver.name}，${hero.portraitMeta}`}
                className="absolute inset-0 h-full w-full object-cover object-[50%_12%]"
                fetchPriority="high"
              />
              <div className="portrait-scan" aria-hidden="true" />

              <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-4">
                <span className="border border-line bg-carbon/75 px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-muted backdrop-blur-sm">
                  {hero.portraitLabel}
                </span>
                <span className="flex items-center gap-1.5 border border-orange/40 bg-carbon/75 px-2 py-1 font-mono text-[8px] tracking-[0.08em] text-orange backdrop-blur-sm">
                  <span className="live-dot !h-1 !w-1" aria-hidden="true" />
                  {stats.driver.countryCode}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-3">
                  <div>
                    <p className="mono text-[8px] tracking-[0.14em] text-white/65">
                      {hero.portraitMeta}
                    </p>
                    <p className="mt-1 text-lg font-bold uppercase tracking-[-0.03em] text-white">
                      {stats.driver.name}
                    </p>
                  </div>
                  <p className="mono text-right text-[7px] leading-relaxed text-white/60">
                    {worldTitles?.value}× WORLD CHAMPION
                    <br />
                    {titleYears}
                  </p>
                </div>
                <p className="mono mt-2 text-[7px] tracking-[0.06em] text-white/50">
                  {hero.portraitCredit}
                </p>
              </div>

              <span
                className="absolute left-0 top-0 z-10 h-8 w-px bg-orange"
                aria-hidden="true"
              />
              <span
                className="absolute left-0 top-0 z-10 h-px w-8 bg-orange"
                aria-hidden="true"
              />
              <span
                className="absolute bottom-0 right-0 z-10 h-8 w-px bg-orange/70"
                aria-hidden="true"
              />
              <span
                className="absolute bottom-0 right-0 z-10 h-px w-8 bg-orange/70"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>

        <div id="telemetry" className="relative">
          <Reveal>
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div className="section-label">
                <span className="index">{telemetrySection.index}</span>
                <span className="rule" />
                <span>{telemetrySection.label}</span>
              </div>
              <p className="mono text-[8px] tracking-[0.08em] text-dim">
                {stats.lastUpdatedLabel}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(340px,390px)]">
            <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
              {stats.headlineStats.map((stat, index) => (
                <StatsCard key={stat.id} stat={stat} index={index} />
              ))}
            </div>
            <DailyMentality
              quotes={quotes}
              heritageNumber={site.number.split(" / ")[0]}
            />
          </div>

          <Reveal delay={90}>
            <div className="mt-2.5 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
              {stats.secondaryStats.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 bg-carbon/70 px-3.5 py-3"
                >
                  <div>
                    <p className="text-[9px] text-muted">{item.label}</p>
                    <p className="mono mt-0.5 text-[7px] uppercase tracking-[0.1em] text-dim">
                      {item.labelEn}
                    </p>
                  </div>
                  <p className="mono text-sm font-medium text-ink">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={130}>
            <div className="mt-6 flex items-center justify-center gap-2.5 text-dim">
              <span className="mono text-[8px] tracking-[0.16em]">
                {hero.scrollLabel}
              </span>
              <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
              <ArrowDown size={11} aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
