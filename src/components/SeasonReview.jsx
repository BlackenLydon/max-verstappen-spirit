import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleDot,
  CloudRain,
  Flag,
  Gauge,
  MapPin,
  Trophy,
  Zap,
} from "lucide-react";
import SectionIntro from "./SectionIntro";
import { Reveal } from "./ui";

const RESULT_LABEL = {
  win: "分站冠军",
  podium: "领奖台",
  points: "积分区",
  dnf: "退赛",
};

const RESULT_TONE = {
  win: "var(--s26-win)",
  podium: "var(--s26-podium)",
  points: "var(--s26-muted)",
  dnf: "var(--color-race-red)",
};

function fmtDate(iso) {
  const [, m, d] = iso.split("-");
  return `${Number(m)}.${Number(d)}`;
}

/* -------------------------------------------------------------------------- */
/* Season arc: cumulative points line + per-round columns                     */
/* -------------------------------------------------------------------------- */

function SeasonArc({ rounds, selected, onSelect, maxCum }) {
  const W = 640;
  const H = 270;
  const PAD = { top: 20, right: 16, bottom: 40, left: 38 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const step = innerW / rounds.length;
  const barW = Math.max(step * 0.46, 5);

  const x = (i) => PAD.left + step * i + step / 2;
  const y = (pts) => PAD.top + innerH - (pts / maxCum) * innerH;

  const linePath = rounds
    .map((r, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(r.cumulative).toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${x(rounds.length - 1).toFixed(1)},${(PAD.top + innerH).toFixed(1)} L${x(0).toFixed(1)},${(PAD.top + innerH).toFixed(1)} Z`;

  const selectedRound = rounds.find((r) => r.round === selected);
  const base = PAD.top + innerH;

  return (
    <div className="s26-arc">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mono text-[9px] uppercase tracking-[0.16em] text-[var(--s26-accent)]">
            POINTS TRAJECTORY / 累计积分
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            23 站的积分曲线。橙色折线是累计积分，柱体按每一站的结果上色：金色是冠军，蓝色是领奖台，红色是退赛。
            <span className="mono ml-1.5 whitespace-nowrap text-[10px] text-dim sm:hidden">
              ← 可横向滑动 →
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {Object.keys(RESULT_LABEL).map((key) => (
            <span
              key={key}
              className="mono flex items-center gap-1.5 text-[8px] uppercase tracking-[0.1em] text-dim"
            >
              <span
                className="h-2 w-2"
                style={{ background: RESULT_TONE[key] }}
                aria-hidden="true"
              />
              {RESULT_LABEL[key]}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-[230px] w-full min-w-[520px] sm:h-[290px]"
          role="img"
          aria-label={`2026 赛季 23 站累计积分曲线，收官 321 分（正赛），含冲刺赛共 341 分`}
        >
          <defs>
            <linearGradient id="s26-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--s26-accent)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="var(--s26-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 100, 200, 300].map((v) => (
            <g key={v}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={y(v)}
                y2={y(v)}
                stroke="var(--color-line)"
                strokeDasharray="3 5"
              />
              <text
                x={PAD.left - 8}
                y={y(v) + 3}
                textAnchor="end"
                className="s26-axis"
              >
                {v}
              </text>
            </g>
          ))}

          {rounds.map((r, i) => {
            const isSelected = r.round === selected;
            const top = y(r.cumulative);
            return (
              <g key={r.round}>
                <rect
                  x={x(i) - barW / 2}
                  y={Math.max(top, base - 1)}
                  width={barW}
                  height={base - Math.max(top, base - 1)}
                  fill={RESULT_TONE[r.result]}
                  opacity={isSelected ? 0.9 : 0.4}
                />
                <rect
                  x={x(i) - step / 2}
                  y={PAD.top}
                  width={step}
                  height={innerH}
                  fill="transparent"
                  className="s26-hit"
                  tabIndex={0}
                  role="button"
                  aria-label={`第 ${r.round} 站 ${r.gp}：${r.finish ? `P${r.finish}` : "退赛"}，+${r.points} 分`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(r.round)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(r.round);
                    }
                  }}
                />
              </g>
            );
          })}

          <path d={areaPath} fill="url(#s26-area)" />
          <path
            d={linePath}
            fill="none"
            stroke="var(--s26-accent)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {rounds.map((r, i) => {
            const isSelected = r.round === selected;
            const isWin = r.result === "win";
            const isDnf = r.result === "dnf";
            return (
              <g key={`pt-${r.round}`} pointerEvents="none">
                {isWin ? (
                  <g>
                    <circle cx={x(i)} cy={y(r.cumulative)} r={isSelected ? 6.5 : 4.6} fill="var(--s26-win)" />
                    <circle cx={x(i)} cy={y(r.cumulative)} r={isSelected ? 11 : 8.5} fill="none" stroke="var(--s26-win)" strokeOpacity="0.4" />
                  </g>
                ) : isDnf ? (
                  <g stroke="var(--color-race-red)" strokeWidth="1.6">
                    <line x1={x(i) - 4} y1={y(r.cumulative) - 4} x2={x(i) + 4} y2={y(r.cumulative) + 4} />
                    <line x1={x(i) + 4} y1={y(r.cumulative) - 4} x2={x(i) - 4} y2={y(r.cumulative) + 4} />
                  </g>
                ) : (
                  <circle
                    cx={x(i)}
                    cy={y(r.cumulative)}
                    r={isSelected ? 3.6 : 2.2}
                    fill="var(--s26-accent)"
                    fillOpacity={isSelected ? 1 : 0.7}
                  />
                )}
              </g>
            );
          })}

          {rounds.map((r, i) => (
            <text
              key={`lb-${r.round}`}
              x={x(i)}
              y={H - 14}
              textAnchor="middle"
              className={`s26-axis ${r.round === selected ? "is-active" : ""}`}
              pointerEvents="none"
            >
              {r.short}
            </text>
          ))}
        </svg>
      </div>

      {selectedRound ? (
        <div className="s26-round-bar" key={selectedRound.round}>
          <span className="mono text-[10px] tracking-[0.1em] text-[var(--s26-accent)]">
            R{String(selectedRound.round).padStart(2, "0")}
          </span>
          <span className="text-[13px] font-medium text-ink">{selectedRound.gp}</span>
          <span className="mono text-[9px] text-dim">{selectedRound.date}</span>
          <span className="s26-round-sep" aria-hidden="true" />
          <span className="mono text-[9px] text-dim">
            发车 P{selectedRound.grid} → {selectedRound.finish ? `P${selectedRound.finish}` : "DNF"}
          </span>
          <span className="mono text-[9px] text-ink">+{selectedRound.points} 分</span>
          <span className="mono text-[9px] text-dim">
            累计 {selectedRound.cumulative}（正赛）
          </span>
          <p className="w-full text-[11.5px] leading-relaxed text-muted">
            {selectedRound.note}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Highlight card                                                             */
/* -------------------------------------------------------------------------- */

function MetricGrid({ metrics }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <p className="mono text-[8px] uppercase tracking-[0.11em] text-dim">
            {metric.label}
          </p>
          <p className="mono mt-1 text-[15px] font-medium tracking-[-0.03em] text-ink">
            {metric.value}
          </p>
        </div>
      ))}
    </div>
  );
}

function DetailLine({ icon: Icon, labelEn, label, children }) {
  return (
    <div className="s26-detail">
      <div className="flex flex-wrap items-center gap-2">
        <Icon aria-hidden="true" size={13} className="text-[var(--s26-accent)]" />
        <span className="mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-ink">
          {labelEn}
        </span>
        <span className="text-[10px] text-dim">/ {label}</span>
      </div>
      <p className="mt-2.5 text-[12.5px] leading-[1.85] text-muted">{children}</p>
    </div>
  );
}

function HighlightCard({ item, chapter, open, onToggle, index }) {
  const panelId = `s26-detail-${item.id}`;

  return (
    <article className="s26-card" data-open={open} data-chapter={item.chapter}>
      <span className="s26-card__index mono" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative z-10 flex h-full flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <span className="mono flex items-center gap-2 text-[8.5px] tracking-[0.1em] text-dim">
            <span className="text-[var(--s26-accent)]">R{String(item.round).padStart(2, "0")}</span>
            <span className="s26-dot" aria-hidden="true" />
            {fmtDate(item.date)} · 2026
          </span>
          <span className="mono flex items-center gap-1.5 border border-[var(--s26-accent)]/35 bg-[var(--s26-accent)]/10 px-2 py-0.5 text-[8px] tracking-[0.1em] text-[var(--s26-accent)]">
            {chapter.label} / {item.tag}
          </span>
        </div>

        <div className="mt-3.5">
          <p className="mono text-[8px] uppercase tracking-[0.14em] text-dim">
            {item.gpEn}
          </p>
          <h3 className="mt-1 text-[clamp(1.15rem,2.1vw,1.5rem)] font-bold leading-[1.15] tracking-[-0.035em] text-ink">
            {item.gp}
          </h3>
          <p className="mt-2 text-[13px] font-medium leading-relaxed text-ink/90">
            {item.headline}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="s26-pill">
            <span className="mono text-[8px] uppercase tracking-[0.1em] text-dim">GRID</span>
            <span className="mono text-[13px] text-ink">P{item.grid}</span>
          </span>
          <ArrowRight size={12} className="text-dim" aria-hidden="true" />
          <span className="s26-pill s26-pill--finish">
            <span className="mono text-[8px] uppercase tracking-[0.1em] text-[var(--s26-accent)]">
              FINISH
            </span>
            <span className="mono text-[13px] text-[var(--s26-accent)]">P{item.finish}</span>
          </span>
          <span className="mono ml-auto flex items-center gap-1.5 text-[9px] tracking-[0.04em] text-dim">
            <MapPin size={10} aria-hidden="true" />
            {item.circuitZh}
          </span>
        </div>

        <p className="s26-teaser mt-auto">
          <span className="mono text-[8px] uppercase tracking-[0.1em] text-dim">KEY FIGURE</span>
          <span className="mono text-[12px] text-ink">{item.metrics[2]?.value}</span>
          <span className="text-[10px] text-muted">{item.metrics[2]?.label}</span>
        </p>

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-between border-t border-line pt-3 text-left"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="mono flex items-center gap-1.5 text-[9px] tracking-[0.08em] text-[var(--s26-accent)]">
            <Zap size={11} aria-hidden="true" />
            {open ? "收起完整复盘" : "展开完整复盘"}
          </span>
          <ChevronDown
            aria-hidden="true"
            size={14}
            className={`text-[var(--s26-accent)] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>

        <div className="s26-detail-wrap" data-open={open} id={panelId} aria-hidden={!open}>
          <div className="s26-detail-inner">
            <div className="border-t border-line pt-4">
              <MetricGrid metrics={item.metrics} />
              <div className="mt-4 space-y-4">
                <DetailLine icon={CloudRain} labelEn="THE DILEMMA" label="困境">
                  {item.dilemma}
                </DetailLine>
                <DetailLine icon={Gauge} labelEn="THE EXECUTION" label="应对">
                  {item.execution}
                </DetailLine>
                <DetailLine icon={CircleDot} labelEn="THE TAKEAWAY" label="精神启发">
                  {item.takeaway}
                </DetailLine>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Section                                                                    */
/* -------------------------------------------------------------------------- */

export default function SeasonReview({ data, section }) {
  const { season, stats, splits, rounds, sprints, chapters, highlights, insights, sources } = data;
  const [selectedRound, setSelectedRound] = useState(23);
  const [chapterFilter, setChapterFilter] = useState("all");
  const [openIds, setOpenIds] = useState(() =>
    highlights[0] ? [highlights[0].id] : [],
  );

  const maxCum = useMemo(
    () => Math.max(...rounds.map((r) => r.cumulative)) + 20,
    [rounds],
  );

  const visible = useMemo(
    () =>
      chapterFilter === "all"
        ? highlights
        : highlights.filter((item) => item.chapter === chapterFilter),
    [chapterFilter, highlights],
  );

  const ordered = useMemo(
    () => (chapterFilter === "all" ? highlights : visible),
    [chapterFilter, highlights, visible],
  );

  const chapterById = useMemo(
    () => Object.fromEntries(chapters.map((chapter) => [chapter.id, chapter])),
    [chapters],
  );

  const gpPoints = rounds.at(-1)?.cumulative ?? 0;
  const sprintPoints = sprints?.totalPoints ?? 0;
  const selfRow = season.standings.find((row) => row.self);

  return (
    <section id="season-2026" className="s26 section-pad relative overflow-hidden">
      <div className="section-shell">
        <Reveal>
          <SectionIntro
            index={section.index}
            label={section.label}
            title={section.title}
            titleEn={section.titleEn}
            description={section.description}
          >
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="mono flex items-center gap-1.5 text-[9px] tracking-[0.14em] text-[var(--s26-accent)]">
                <span className="h-1.5 w-1.5 bg-[var(--s26-accent)]" aria-hidden="true" />
                {season.year} / {season.standings.length > 0 ? "23 ROUNDS" : "SEASON"}
              </span>
              <span className="mono text-[9px] tracking-[0.1em] text-dim">
                收官：{season.meta.at(-1)?.value}
              </span>
            </div>
          </SectionIntro>
        </Reveal>

        {/* Verdict + KPI ribbon */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-stretch lg:gap-8">
          <Reveal className="h-full">
            <div className="s26-verdict">
              <p className="mono text-[9px] uppercase tracking-[0.16em] text-[var(--s26-accent)]">
                {season.verdictEn}
              </p>
              <p className="mt-3 text-[clamp(1.05rem,2vw,1.32rem)] font-semibold leading-[1.55] tracking-[-0.02em] text-ink">
                {season.verdict}
              </p>
              {season.verdictNote ? (
                <p className="mt-3 text-[10.5px] leading-[1.8] text-dim">
                  {season.verdictNote}
                </p>
              ) : null}
              <p className="mt-4 text-[12.5px] leading-[1.9] text-muted">{season.lede}</p>
              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 sm:grid-cols-4">
                {season.meta.map((meta) => (
                  <div key={meta.label}>
                    <p className="mono text-[8px] uppercase tracking-[0.12em] text-dim">
                      {meta.label}
                    </p>
                    <p className="mono mt-1 text-[11px] text-ink">{meta.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="h-full">
            <div className="s26-kpis grid h-full grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.id} className="s26-kpi flex flex-col">
                  <p className="mono flex items-center justify-between gap-2 text-[8px] uppercase tracking-[0.1em] text-dim">
                    {stat.labelEn}
                    <span
                      className="s26-kpi__dot"
                      data-accent={stat.accent}
                      aria-hidden="true"
                    />
                  </p>
                  <p className="s26-kpi__value">{stat.value}</p>
                  <p className="text-[10.5px] leading-tight text-muted">{stat.label}</p>
                  <p className="mono mt-1.5 text-[8px] leading-snug tracking-[0.02em] text-dim">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Season arc */}
        <Reveal delay={60}>
          <div className="mt-6 sm:mt-8">
            <SeasonArc
              rounds={rounds}
              selected={selectedRound}
              onSelect={setSelectedRound}
              maxCum={maxCum}
            />
            <p className="mono mt-3 text-[8.5px] leading-relaxed tracking-[0.04em] text-dim">
              * 曲线为 23 站正赛累计 {gpPoints} 分；加上 6 场冲刺赛的 {sprintPoints} 分，赛季总积分为{" "}
              {selfRow?.points ?? 341} 分。
            </p>
          </div>
        </Reveal>

        {/* First half / second half */}
        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2">
          {splits.map((split, index) => (
            <Reveal key={split.label} delay={index * 70}>
              <div className="s26-split" data-half={index === 0 ? "first" : "second"}>
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="mono text-[8px] uppercase tracking-[0.14em] text-dim">
                      {split.labelEn}
                    </p>
                    <h3 className="mt-1 text-[15px] font-bold tracking-[-0.02em] text-ink">
                      {split.label}
                    </h3>
                  </div>
                  <p className="mono text-[28px] font-medium leading-none tracking-[-0.05em] text-[var(--s26-accent)]">
                    {split.points}
                    <span className="ml-1 text-[9px] tracking-[0.08em] text-dim">PTS</span>
                  </p>
                </div>

                <div className="s26-split__bar" aria-hidden="true">
                  <span style={{ width: `${(split.points / 341) * 100}%` }} />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <span className="mono text-[9px] text-muted">
                    胜 <span className="text-ink">{split.wins}</span>
                  </span>
                  <span className="mono text-[9px] text-muted">
                    台 <span className="text-ink">{split.podiums}</span>
                  </span>
                  <span className="mono text-[9px] text-muted">
                    退赛 <span className="text-ink">{split.dnf}</span>
                  </span>
                  <span className="mono ml-auto text-[8px] tracking-[0.08em] text-dim">
                    占全季 {((split.points / 341) * 100).toFixed(1)}%
                  </span>
                </div>

                <p className="mt-2.5 text-[11.5px] leading-relaxed text-muted">{split.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Highlight stories */}
        <div className="mt-12 sm:mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="mono text-[9px] uppercase tracking-[0.16em] text-[var(--s26-accent)]">
                {String(highlights.length).padStart(2, "0")} DRIVES / 2026
              </p>
              <h3 className="mt-1.5 text-[clamp(1.3rem,2.4vw,1.75rem)] font-bold tracking-[-0.035em] text-ink">
                {highlights.length} 场值得重看的比赛
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="按章节筛选">
              <button
                type="button"
                className="filter-chip"
                aria-pressed={chapterFilter === "all"}
                onClick={() => setChapterFilter("all")}
              >
                全部
                <span className="count">{highlights.length}</span>
              </button>
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed={chapterFilter === chapter.id}
                  onClick={() => setChapterFilter(chapter.id)}
                  title={chapter.desc}
                >
                  {chapter.label}
                  <span className="count">
                    {highlights.filter((item) => item.chapter === chapter.id).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="s26-highlights mt-5">
            {ordered.map((item, index) => (
              <Reveal key={item.id} delay={index * 50} className="s26-highlight-item">
                <HighlightCard
                  item={item}
                  chapter={chapterById[item.chapter]}
                  index={highlights.indexOf(item)}
                  open={openIds.includes(item.id)}
                  onToggle={() =>
                    setOpenIds((current) =>
                      current.includes(item.id)
                        ? current.filter((id) => id !== item.id)
                        : [...current, item.id],
                    )
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Insights + standings */}
        <div className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
          <div>
            <p className="mono text-[9px] uppercase tracking-[0.16em] text-[var(--s26-accent)]">
              THREE READINGS
            </p>
            <h3 className="mt-1.5 text-[clamp(1.15rem,2vw,1.4rem)] font-bold tracking-[-0.03em] text-ink">
              这一年真正发生了什么
            </h3>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {insights.map((insight, index) => (
                <div key={insight.title} className="flex gap-4 py-4">
                  <span className="mono pt-0.5 text-[10px] text-[var(--s26-accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold leading-snug text-ink">
                      {insight.title}
                    </p>
                    <p className="mt-1.5 text-[11.5px] leading-[1.85] text-muted">
                      {insight.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mono text-[9px] uppercase tracking-[0.16em] text-[var(--s26-accent)]">
              FINAL STANDINGS
            </p>
            <h3 className="mt-1.5 text-[clamp(1.15rem,2vw,1.4rem)] font-bold tracking-[-0.03em] text-ink">
              车手年度前五
            </h3>

            <div className="mt-4 border border-line">
              {season.standings.map((row) => (
                <div key={row.pos} className="s26-standing" data-self={row.self}>
                  <span className="mono text-[10px] text-dim">{row.pos}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-medium text-ink">
                      {row.driver}
                    </span>
                    <span className="mono text-[8px] uppercase tracking-[0.08em] text-dim">
                      {row.team}
                    </span>
                  </span>
                  <span className="mono ml-auto text-right">
                    <span className="block text-[13px] text-ink">{row.points}</span>
                    <span className="block text-[8px] text-dim">{row.wins} 胜</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2.5 border border-line bg-panel-soft/60 p-3.5">
              <Trophy
                aria-hidden="true"
                size={14}
                className="mt-0.5 shrink-0 text-[var(--s26-accent)]"
              />
              <p className="text-[11px] leading-relaxed text-muted">
                <span className="text-ink">{season.champion.name}</span>（{season.champion.nameZh}，
                {season.champion.team}）以 {season.champion.points} 分夺冠。{season.champion.clinch}。
              </p>
            </div>

            <div className="mt-4 flex items-start gap-2.5">
              <Flag aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-dim" />
              <p className="mono text-[8px] leading-relaxed tracking-[0.04em] text-dim">
                数据来源：{sources.map((source) => source.label).join("；")}。数据截至 2026-12-06
                阿布扎比站后。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
