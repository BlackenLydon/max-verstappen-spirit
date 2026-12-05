import { ArrowUp, ExternalLink, GitFork, Heart } from "lucide-react";
import site from "../data/site.json";
import stats from "../data/stats.json";

export default function Footer() {
  const { footer } = site;
  const [heritageNumber, championNumber] = site.number.split(" / ");
  const nameParts = site.name.split(" ");
  const siteMark = nameParts.at(-1).toUpperCase();
  const fullName = nameParts.slice(0, -1).join(" ").toUpperCase();

  const backToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-carbon-deep">
      <div
        className="pointer-events-none absolute -bottom-24 right-0 select-none font-mono text-[18rem] font-semibold leading-none tracking-[-0.12em] text-white/[0.018]"
        aria-hidden="true"
      >
        {heritageNumber}
      </div>

      <div className="section-shell relative z-10">
        <div className="grid gap-10 py-12 lg:grid-cols-[1.25fr_0.75fr] lg:py-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-[4.1rem] items-stretch border border-line-strong bg-panel/60">
                <span className="mono flex flex-1 items-center justify-center text-[12px] text-ink">
                  {heritageNumber}
                </span>
                <span className="flex w-4 items-center justify-center border-x border-line">
                  <span className="h-3 w-px rotate-[24deg] bg-orange" />
                </span>
                <span className="mono flex flex-1 items-center justify-center text-[12px] text-orange">
                  {championNumber}
                </span>
              </span>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink">
                  {fullName} <span className="text-orange">{siteMark}</span>
                </p>
                <p className="mono mt-0.5 text-[8px] tracking-[0.14em] text-dim">
                  {site.nameZh} / OPEN-SOURCE FAN ARCHIVE
                </p>
              </div>
            </div>

            <div className="mt-6 max-w-[42rem] border border-line bg-panel/30 p-4">
              <p className="mono text-[8px] uppercase tracking-[0.14em] text-orange">
                Disclaimer / 免责声明
              </p>
              <p className="mt-2 text-[12px] leading-[1.9] text-muted">
                {footer.disclaimer}
              </p>
              <p className="mono mt-2 text-[7.5px] leading-[1.7] tracking-[0.04em] text-dim">
                {footer.statement}
              </p>
            </div>
            <p className="mt-3 max-w-[39rem] text-[11.5px] leading-[1.9] text-dim">
              {footer.builtWith}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {site.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="footer-link mono text-[8px] tracking-[0.1em]"
                >
                  {item.labelEn}
                </a>
              ))}
            </div>
          </div>

          <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-4 border border-line bg-panel/45 px-4 py-3.5 transition-colors hover:border-orange/40"
            >
              <span className="flex items-center gap-2.5">
                <GitFork size={14} className="text-orange" aria-hidden="true" />
                <span className="mono text-[9px] tracking-[0.08em] text-ink">
                  GITHUB REPOSITORY
                </span>
              </span>
              <ExternalLink size={12} className="text-dim" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={backToTop}
              className="flex items-center justify-between gap-4 border border-line bg-panel/45 px-4 py-3.5 text-left transition-colors hover:border-orange/40"
            >
              <span className="flex items-center gap-2.5">
                <ArrowUp size={14} className="text-orange" aria-hidden="true" />
                <span className="mono text-[9px] tracking-[0.08em] text-ink">
                  {footer.backToTop}
                </span>
              </span>
              <span className="mono text-[8px] tracking-[0.08em] text-dim">
                TOP
              </span>
            </button>

            <details className="border border-line bg-panel/30 sm:col-span-2 lg:col-span-1">
              <summary className="credit-summary flex items-center justify-between gap-4 px-4 py-3">
                <span className="font-mono text-[8px] tracking-[0.1em] text-muted">
                  {footer.creditTitle}
                </span>
                <span className="font-mono text-[8px] text-dim">+</span>
              </summary>
              <div className="space-y-3 border-t border-line px-4 py-3">
                <div>
                  <p className="mono text-[8px] uppercase tracking-[0.1em] text-muted">
                    Data sources
                  </p>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {stats.sources.map((source) => (
                      <a
                        key={source.url}
                        href={source.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-[9px] leading-relaxed text-dim underline decoration-line-strong underline-offset-2 hover:text-orange"
                      >
                        {source.label}
                      </a>
                    ))}
                  </div>
                </div>
                <p className="text-[9px] leading-relaxed text-dim">
                  {footer.photoCredit.label}
                  <br />
                  <a
                    href={footer.photoCredit.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-muted underline decoration-line-strong underline-offset-2 hover:text-orange"
                  >
                    {footer.photoCredit.license} / Wikimedia Commons
                  </a>
                </p>
                <p className="text-[9px] leading-relaxed text-dim">
                  {footer.trackCredit.label}
                  <br />
                  <a
                    href={footer.trackCredit.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-muted underline decoration-line-strong underline-offset-2 hover:text-orange"
                  >
                    {footer.trackCredit.license}
                  </a>
                </p>
              </div>
            </details>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[8px] tracking-[0.08em] text-dim">
            © {new Date().getFullYear()} {site.name.toUpperCase()} / FAN-MADE,
            NOT OFFICIAL
          </p>
          <p className="mono flex items-center gap-1.5 text-[8px] tracking-[0.08em] text-dim">
            MADE WITH{" "}
            <Heart size={9} className="text-race-red" aria-hidden="true" /> AND
            TOO MUCH TELEMETRY / DATA TO {stats.lastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
