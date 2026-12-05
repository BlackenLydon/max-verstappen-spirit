export default function SectionIntro({
  index,
  label,
  title,
  titleEn,
  description,
  children,
}) {
  return (
    <header className="relative overflow-hidden border-b border-line pb-8 pt-1 sm:pb-10">
      <span className="section-watermark" aria-hidden="true">
        {titleEn}
      </span>

      <div className="relative z-10">
        <div className="section-label">
          <span className="index">{index}</span>
          <span className="rule" />
          <span>{label}</span>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:items-end lg:gap-12">
          <h2 className="section-title text-ink">
            {title}
            <span className="text-orange">.</span>
          </h2>

          <div>
            <p className="max-w-[34rem] text-[13px] leading-[1.9] text-muted sm:text-[14px]">
              {description}
            </p>
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
