import { useState } from "react";
import {
  ArrowRight,
  Brain,
  ChevronDown,
  CloudRain,
  Gauge,
  MapPin,
  Timer,
} from "lucide-react";
import SectionIntro from "./SectionIntro";
import { Reveal } from "./ui";

function PositionCompare({ race, labels }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="pos-compare">
        <div>
          <p className="mono mb-1.5 text-[8px] uppercase tracking-[0.12em] text-dim">
            {labels.grid}
          </p>
          <div className="pos-box">P{race.startPos}</div>
        </div>
        <ArrowRight className="pos-arrow" size={15} aria-hidden="true" />
        <div>
          <p className="mono mb-1.5 text-[8px] uppercase tracking-[0.12em] text-orange">
            {labels.finish}
          </p>
          <div className="pos-box pos-box--finish">P{race.finishPos}</div>
        </div>
      </div>
      <p className="mono text-[8px] tracking-[0.06em] text-dim">
        {race.winningMargin}
      </p>
    </div>
  );
}

function DetailBlock({ icon: Icon, label, labelEn, children }) {
  return (
    <div className="detail-block">
      <div className="flex flex-wrap items-center gap-2">
        <Icon aria-hidden="true" size={14} className="text-orange" />
        <span className="mono text-[9px] font-medium uppercase tracking-[0.13em] text-ink">
          {labelEn}
        </span>
        <span className="text-[10px] text-dim">/ {label}</span>
      </div>
      <p className="mt-3 text-[13px] leading-[1.85] text-muted">{children}</p>
    </div>
  );
}

function RaceCard({ race, open, onToggle, labels }) {
  const panelId = `race-detail-${race.id}`;

  return (
    <article className="race-card" data-open={open}>
      <div
        className="race-card__glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <img
        src={race.trackImage}
        alt=""
        aria-hidden="true"
        className="track-watermark"
        loading="lazy"
      />

      <div className="relative z-10">
        <div className="w-full p-4 text-left sm:p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line pb-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 border border-race-red/35 bg-race-red/10 px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-[#ff716b]">
                <span
                  className="h-1 w-1 rounded-full bg-race-red"
                  aria-hidden="true"
                />
                {race.tag}
              </span>
              <span className="mono text-[8px] tracking-[0.1em] text-dim">
                {race.year} / {race.round}
              </span>
            </div>
            <span className="mono flex items-center gap-1.5 text-[8px] tracking-[0.06em] text-dim">
              <MapPin size={10} aria-hidden="true" />
              {race.circuit}
            </span>
          </div>

          <div className="mt-4 grid gap-5 sm:gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="min-w-0">
              <p className="mono text-[8px] uppercase tracking-[0.15em] text-orange">
                {race.grandPrixEn}
              </p>
              <h3 className="mt-1.5 text-[clamp(1.55rem,3.1vw,2.6rem)] font-bold leading-none tracking-[-0.045em] text-ink">
                {race.grandPrix}
              </h3>
              <p className="mt-2.5 max-w-xl text-[12px] leading-relaxed text-muted sm:text-[12.5px]">
                {race.headline}
              </p>
            </div>

            <PositionCompare race={race} labels={labels} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
            <span className="mono flex items-center gap-1.5 text-[9px] tracking-[0.04em] text-dim">
              <Timer size={10} aria-hidden="true" />
              {race.stat}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-medium tracking-[0.08em] text-orange">
              {open ? labels.collapseLabel : labels.expandLabel}
              <ChevronDown
                aria-hidden="true"
                size={13}
                className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              />
            </span>
          </div>
        </div>

        <button
          type="button"
          className="absolute inset-0 z-20 w-full cursor-pointer"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? labels.collapseLabel : labels.expandLabel}：${race.grandPrix}`}
        />
      </div>

      <div
        className="race-detail relative z-10"
        data-open={open}
        id={panelId}
        aria-hidden={!open}
      >
        <div className="race-detail__inner">
          <div className="border-t border-line p-4 sm:p-5 md:p-7">
            <div className="grid gap-x-8 gap-y-6 lg:grid-cols-3">
              <DetailBlock
                icon={CloudRain}
                label={labels.dilemmaLabel}
                labelEn={labels.dilemmaLabelEn}
              >
                {race.dilemma}
              </DetailBlock>
              <DetailBlock
                icon={Gauge}
                label={labels.executionLabel}
                labelEn={labels.executionLabelEn}
              >
                {race.execution}
              </DetailBlock>
              <DetailBlock
                icon={Brain}
                label={labels.takeawayLabel}
                labelEn={labels.takeawayLabelEn}
              >
                {race.takeaway}
              </DetailBlock>
            </div>

            <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-[minmax(0,1fr)_150px] sm:items-center">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="mono text-[8px] uppercase tracking-[0.12em] text-dim">
                    Race Time
                  </p>
                  <p className="mono mt-1 text-[12px] text-ink">
                    {race.raceTime}
                  </p>
                </div>
                <div>
                  <p className="mono text-[8px] uppercase tracking-[0.12em] text-dim">
                    Laps
                  </p>
                  <p className="mono mt-1 text-[12px] text-ink">{race.laps}</p>
                </div>
                <div>
                  <p className="mono text-[8px] uppercase tracking-[0.12em] text-dim">
                    Circuit
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-ink">
                    {race.circuitZh}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center rounded-sm border border-line bg-carbon/35 p-2">
                <img
                  src={race.trackImage}
                  alt={`${race.circuitZh}赛道图`}
                  className="track-thumb h-[88px] w-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            <p className="mono mt-3 text-[7px] tracking-[0.04em] text-dim">
              {race.trackCredit}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function RaceTimeline({ races, section }) {
  const [openId, setOpenId] = useState(races[0]?.id ?? null);

  return (
    <section
      id="iconic-drives"
      className="section-pad relative overflow-hidden"
    >
      <div className="section-shell">
        <Reveal>
          <SectionIntro
            index={section.index}
            label={section.label}
            title={section.title}
            titleEn={section.titleEn}
            description={section.description}
          >
            <div className="mt-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-orange" aria-hidden="true" />
              <span className="mono text-[9px] tracking-[0.14em] text-muted">
                {section.countLabel}
              </span>
            </div>
          </SectionIntro>
        </Reveal>

        <div className="relative mt-10 sm:mt-12">
          <div
            className="absolute bottom-0 left-[37px] top-0 hidden w-px bg-line md:block"
            aria-hidden="true"
          />

          <div className="space-y-4">
            {races.map((race, index) => (
              <Reveal key={race.id} delay={index * 80}>
                <div className="relative grid gap-4 md:grid-cols-[78px_minmax(0,1fr)] md:gap-8">
                  <div className="hidden flex-col items-start pt-1 md:flex">
                    <div className="race-year">{race.year}</div>
                    <span
                      className="ml-[37px] mt-3 h-2 w-2 rounded-full border border-orange bg-carbon"
                      aria-hidden="true"
                    />
                  </div>

                  <RaceCard
                    race={race}
                    open={openId === race.id}
                    onToggle={() =>
                      setOpenId((current) =>
                        current === race.id ? null : race.id,
                      )
                    }
                    labels={section}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
