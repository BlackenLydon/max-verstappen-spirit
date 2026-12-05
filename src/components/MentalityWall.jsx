import { useMemo, useState } from "react";
import { ExternalLink, MessageSquare, Quote, Radio } from "lucide-react";
import SectionIntro from "./SectionIntro";
import { Reveal } from "./ui";

const categoryStyles = {
  专注当下: "border-orange/35 bg-orange/10 text-orange",
  抗压与大心脏: "border-race-red/35 bg-race-red/10 text-[#ff716b]",
  复盘与成长: "border-rb-blue/40 bg-rb-blue/10 text-[#93a1ff]",
  边界感: "border-line-strong bg-white/[0.03] text-muted",
};

function QuoteCard({ quote, number, featured = false, driverNumber }) {
  const isRadio = quote.type === "team-radio";
  const TypeIcon = isRadio ? Radio : MessageSquare;

  return (
    <article
      className={`quote-card filter-enter ${featured ? "xl:col-span-2" : ""}`}
      data-radio={isRadio}
      style={{ animationDelay: `${(number % 8) * 35}ms` }}
    >
      {featured ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 select-none font-mono text-[10rem] font-medium leading-none text-white/[0.025] xl:block"
        >
          {driverNumber}
        </span>
      ) : null}

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="mono text-[8px] tracking-[0.13em] text-dim">
          Q.{String(number).padStart(2, "0")}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.1em] ${
            isRadio ? "text-[#ff716b]" : "text-dim"
          }`}
        >
          <TypeIcon aria-hidden="true" size={10} />
          {isRadio
            ? "TEAM RADIO"
            : quote.type === "press-conference"
              ? "PRESS CONF."
              : "INTERVIEW"}
        </span>
      </div>

      <div className="relative z-10 mt-5">
        <p
          className={`quote-en text-ink ${featured ? "xl:text-[1.55rem]" : ""}`}
        >
          <span className="text-orange">“</span>
          {quote.en}
          <span className="text-orange">”</span>
        </p>
        <p className="quote-zh mt-3">{quote.zh}</p>
      </div>

      <div className="relative z-10 mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`border px-2 py-1 font-mono text-[8px] tracking-[0.06em] ${
              categoryStyles[quote.category] ?? categoryStyles["边界感"]
            }`}
          >
            {quote.category}
          </span>
          <a
            href={quote.sourceUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-1 font-mono text-[8px] tracking-[0.04em] text-dim transition-colors hover:text-orange"
          >
            {quote.source}
            <ExternalLink
              aria-hidden="true"
              size={9}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
        <p className="mt-2.5 border-t border-line pt-2.5 text-[11px] leading-relaxed text-dim">
          {quote.context}
        </p>
      </div>
    </article>
  );
}

export default function MentalityWall({ data, section, driverNumber }) {
  const [activeCategory, setActiveCategory] = useState(section.allLabel);
  const allLabel = section.allLabel;

  const counts = useMemo(() => {
    const result = { [allLabel]: data.quotes.length };
    data.categories.forEach((category) => {
      result[category.label] = data.quotes.filter(
        (quote) => quote.category === category.label,
      ).length;
    });
    return result;
  }, [allLabel, data]);

  const filteredQuotes = useMemo(() => {
    if (activeCategory === allLabel) return data.quotes;
    return data.quotes.filter((quote) => quote.category === activeCategory);
  }, [activeCategory, allLabel, data.quotes]);

  return (
    <section
      id="mentality"
      className="section-pad relative overflow-hidden border-t border-line/60 bg-carbon-deep"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_6%,rgba(30,65,255,0.09),transparent_30%)]"
        aria-hidden="true"
      />
      <div className="section-shell relative z-10">
        <Reveal>
          <SectionIntro
            index={section.index}
            label={section.label}
            title={section.title}
            titleEn={section.titleEn}
            description={section.description}
          >
            <div className="mt-4 flex items-center gap-2">
              <Quote size={12} className="text-orange" aria-hidden="true" />
              <span className="mono text-[9px] tracking-[0.12em] text-muted">
                {data.quotes.length} REAL QUOTES / VERIFIED SOURCES
              </span>
            </div>
          </SectionIntro>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-6 flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="按分类筛选心态语录"
            >
              <button
                type="button"
                className="filter-chip"
                aria-pressed={activeCategory === allLabel}
                onClick={() => setActiveCategory(allLabel)}
              >
                {allLabel}
                <span className="count">{counts[allLabel]}</span>
              </button>
              {data.categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed={activeCategory === category.label}
                  onClick={() => setActiveCategory(category.label)}
                >
                  {category.label}
                  <span className="count">{counts[category.label]}</span>
                </button>
              ))}
            </div>

            <p
              className="mono shrink-0 text-[8px] tracking-[0.1em] text-dim"
              aria-live="polite"
            >
              SHOWING {String(filteredQuotes.length).padStart(2, "0")} /{" "}
              {String(data.quotes.length).padStart(2, "0")}{" "}
              {section.countSuffix}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid items-stretch gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredQuotes.map((quote) => {
            const number = data.quotes.findIndex(
              (item) => item.id === quote.id,
            );
            return (
              <QuoteCard
                key={`${activeCategory}-${quote.id}`}
                quote={quote}
                number={number + 1}
                featured={activeCategory === allLabel && number === 6}
                driverNumber={driverNumber}
              />
            );
          })}
        </div>

        <p className="mono mt-5 text-[9px] leading-relaxed tracking-[0.04em] text-dim">
          *
          英文原话保留采访与转播中的原始表达；中文为本站意译。点击出处可核对上下文。
        </p>
      </div>
    </section>
  );
}
