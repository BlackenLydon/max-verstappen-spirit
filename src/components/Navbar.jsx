import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Users, X } from "lucide-react";
import site from "../data/site.json";

function Mark({ number }) {
  const [heritageNumber, championNumber] = number.split(" / ");

  return (
    <span className="brand-mark flex h-10 shrink-0 items-stretch border border-line-strong bg-panel/70">
      <span className="mono flex flex-1 items-center justify-center text-[13px] font-medium tracking-[-0.04em] text-ink">
        {heritageNumber}
      </span>
      <span className="flex w-[1.05rem] items-center justify-center border-x border-line bg-carbon/70">
        <span className="h-3.5 w-px rotate-[24deg] bg-orange" />
      </span>
      <span className="mono flex flex-1 items-center justify-center text-[13px] font-medium text-orange">
        {championNumber}
      </span>
    </span>
  );
}

export default function Navbar() {
  const nameParts = site.name.split(" ");
  const siteMark = nameParts.at(-1).toUpperCase();
  const fullName = nameParts.slice(0, -1).join(" ").toUpperCase();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 18);
      setProgress(scrollable > 0 ? Math.min((top / scrollable) * 100, 100) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = site.nav
      .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
      .filter((section) => section.el);

    if (!sections.length) return undefined;

    let frame = 0;

    // Resolve the section from the current reading position instead of relying
    // on IntersectionObserver entries. Entries only fire when a target crosses
    // a threshold, so a very tall section (2026 review is ~4000px) could be
    // overwritten by a stale neighbour entry and never correct itself.
    const update = () => {
      frame = 0;

      // Switch as soon as a section heading reaches the band right below the
      // fixed navbar, so what the reader sees at the top of the viewport is
      // what the nav highlights.
      const line = Math.min(120, window.innerHeight * 0.22);
      let current = sections[0].id;
      let currentTop = Number.NEGATIVE_INFINITY;

      for (const { id, el } of sections) {
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > currentTop) {
          currentTop = top;
          current = id;
        }
      }

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      setActive(atBottom ? sections[sections.length - 1].id : current);
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative transition-colors duration-300 ${
          scrolled || open
            ? "border-b border-line bg-carbon/90 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="section-shell flex h-[72px] items-center justify-between gap-3 sm:gap-5">
          <a
            href="#top"
            className="group flex min-w-0 items-center gap-3"
            aria-label={`${site.name} 首页`}
            onClick={() => setOpen(false)}
          >
            <Mark number={site.number} />
            <span className="min-w-0">
              <span className="mono hidden truncate text-[8px] uppercase tracking-[0.2em] text-muted sm:block">
                {fullName}
              </span>
              <span className="brand-name block truncate text-[12px] font-bold uppercase tracking-[0.08em] text-ink transition-colors group-hover:text-orange sm:text-[13px]">
                {siteMark}
                <span className="text-orange">.</span>
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="主导航"
          >
            {site.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link"
                data-active={active === item.id}
                aria-current={active === item.id ? "location" : undefined}
              >
                <span>{item.label}</span>
                <span className="hidden text-[8px] text-dim xl:inline">
                  {item.labelEn}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-primary hidden sm:inline-flex"
            >
              <Users aria-hidden="true" size={14} strokeWidth={1.8} />
              <span>
                <span className="hidden sm:inline">参与共建 / </span>PIT CREW
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={13}
                strokeWidth={2}
                className="hidden sm:block"
              />
            </a>

            <button
              type="button"
              className="icon-button lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "关闭导航菜单" : "打开导航菜单"}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-line/60">
          <div
            className="h-full bg-orange transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-carbon/98 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="section-shell flex min-h-full flex-col py-8">
          <p className="eyebrow text-dim">
            NAVIGATION / {site.number.replace(" / ", "—")}
          </p>
          <nav className="mt-4 flex flex-col" aria-label="移动端导航">
            {site.nav.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center justify-between border-b border-line py-5"
                onClick={() => setOpen(false)}
              >
                <span className="flex items-baseline gap-4">
                  <span className="mono text-[10px] text-orange">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-2xl font-bold tracking-[-0.03em] text-ink group-hover:text-orange">
                    {item.label}
                  </span>
                </span>
                <span className="mono text-[9px] tracking-[0.12em] text-dim">
                  {item.labelEn}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-8">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-primary w-full"
              onClick={() => setOpen(false)}
            >
              <Users aria-hidden="true" size={15} />
              参与共建 / PIT CREW
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
            <p className="mono mt-4 text-[9px] leading-relaxed tracking-[0.12em] text-dim">
              OPEN SOURCE FAN ARCHIVE / {site.number}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
