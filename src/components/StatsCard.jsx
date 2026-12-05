import { CountUp, Reveal } from "./ui";

const accentMap = {
  orange: "bg-orange",
  red: "bg-race-red",
  blue: "bg-rb-blue",
};

export default function StatsCard({ stat, index }) {
  return (
    <Reveal delay={index * 70}>
      <article className="stat-card h-full">
        <div className="flex items-start justify-between gap-4">
          <span className="mono text-[9px] tracking-[0.18em] text-dim">
            {String(index + 1).padStart(2, "0")} / DATA
          </span>
          <span
            className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${accentMap[stat.accent] ?? "bg-orange"}`}
            aria-hidden="true"
          />
        </div>

        <div className="mt-7 flex items-baseline gap-1">
          <CountUp value={stat.value} className="stat-number text-ink" />
          {stat.suffix ? (
            <span className="mono pb-0.5 text-2xl text-orange">
              {stat.suffix}
            </span>
          ) : null}
        </div>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-line pt-3">
            <h3 className="text-[14px] font-semibold tracking-[0.02em] text-ink">
              {stat.label}
            </h3>
            <span className="mono text-[8px] uppercase tracking-[0.12em] text-dim">
              {stat.labelEn}
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            {stat.detail}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
