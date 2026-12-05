import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Radio, RefreshCw } from "lucide-react";
import { Reveal } from "./ui";

function getDailyIndex(total) {
  const now = new Date();
  const seed =
    now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
  return seed % total;
}

export default function DailyMentality({ quotes, heritageNumber }) {
  const [index, setIndex] = useState(() => getDailyIndex(quotes.length));
  const [copied, setCopied] = useState(false);
  const quote = quotes[index];

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const counter = useMemo(
    () =>
      `${String(index + 1).padStart(2, "0")} / ${String(quotes.length).padStart(2, "0")}`,
    [index, quotes.length],
  );

  const shuffle = () => {
    setIndex((previous) => {
      if (quotes.length < 2) return previous;
      let next = Math.floor(Math.random() * quotes.length);
      if (next === previous) next = (next + 1) % quotes.length;
      return next;
    });
    setCopied(false);
  };

  const copyQuote = async () => {
    const payload = `${quote.en}\n${quote.zh}\n— ${quote.context}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Reveal delay={220} className="h-full">
      <aside
        className="daily-card h-full"
        data-number={heritageNumber}
        aria-labelledby="daily-mentality-title"
      >
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Radio aria-hidden="true" size={12} className="text-orange" />
            <h2
              id="daily-mentality-title"
              className="mono text-[9px] font-medium tracking-[0.14em] text-ink"
            >
              今日心态
              <span className="ml-1.5 text-dim">/ DAILY MENTALITY</span>
            </h2>
          </div>
          <span className="mono text-[8px] tracking-[0.12em] text-dim">
            {counter}
          </span>
        </div>

        <div
          className="relative z-10 mt-4"
          aria-live="polite"
          aria-atomic="true"
        >
          <div key={quote.id} className="quote-swap">
            <p className="text-[15px] font-semibold leading-[1.45] tracking-[-0.02em] text-ink sm:text-[16px]">
              <span className="text-orange">“</span>
              {quote.en}
              <span className="text-orange">”</span>
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              {quote.zh}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-orange/35 bg-orange/10 px-2 py-1 font-mono text-[8px] tracking-[0.08em] text-orange">
              {quote.category}
            </span>
            {quote.type === "team-radio" ? (
              <span className="border border-race-red/35 bg-race-red/10 px-2 py-1 font-mono text-[8px] tracking-[0.08em] text-[#ff6b65]">
                TEAM RADIO
              </span>
            ) : null}
            <span className="min-w-0 flex-1 truncate font-mono text-[9px] text-dim">
              {quote.context}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
            <button
              type="button"
              onClick={shuffle}
              className="group inline-flex items-center gap-1.5 font-mono text-[9px] font-medium tracking-[0.1em] text-orange transition-colors hover:text-orange-soft"
            >
              <RefreshCw
                aria-hidden="true"
                size={12}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
              换一条
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={copyQuote}
                className="icon-button !h-7 !w-7 !border-line"
                aria-label={copied ? "已复制语录" : "复制这条语录"}
                title={copied ? "已复制" : "复制语录"}
              >
                {copied ? (
                  <Check aria-hidden="true" size={12} className="text-orange" />
                ) : (
                  <Copy aria-hidden="true" size={12} />
                )}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </Reveal>
  );
}
