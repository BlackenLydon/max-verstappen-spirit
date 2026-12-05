import {
  ArrowRight,
  ArrowUpRight,
  Database,
  FileText,
  GitFork,
  GitPullRequest,
  MessageSquarePlus,
  Users,
} from "lucide-react";
import SectionIntro from "./SectionIntro";
import { Reveal } from "./ui";

export default function PitWall({
  section,
  site,
  stats,
  raceCount,
  quoteCount,
}) {
  return (
    <section
      id="pit-wall"
      className="section-pad relative overflow-hidden border-t border-line/60"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,107,0,0.08),transparent_32%)]"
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
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="mono text-[9px] tracking-[0.12em] text-orange">
                {raceCount} RACES
              </span>
              <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
              <span className="mono text-[9px] tracking-[0.12em] text-muted">
                {quoteCount} QUOTES
              </span>
              <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
              <span className="mono text-[9px] tracking-[0.12em] text-muted">
                OPEN FOR CONTRIBUTIONS
              </span>
            </div>
          </SectionIntro>
        </Reveal>

        <Reveal delay={100}>
          <div className="pit-panel mt-9">
            <div className="relative z-10 grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-12 lg:p-10">
              <div>
                <div className="flex items-center gap-2.5">
                  <Users size={13} className="text-orange" aria-hidden="true" />
                  <span className="mono text-[9px] tracking-[0.15em] text-orange">
                    OPEN SOURCE / PIT CREW
                  </span>
                </div>

                <h3 className="mt-4 max-w-[34rem] text-[clamp(1.7rem,3.2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.045em] text-ink">
                  把下一场经典战役，
                  <br />
                  加进数据里。
                </h3>

                <p className="mt-4 max-w-[33rem] text-[13px] leading-[1.85] text-muted">
                  你不需要改 React 组件。只要把比赛、语录和出处整理进
                  JSON，页面就会自动读取。数据是开放的，观点可以讨论，但出处必须可核对。
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-primary"
                  >
                    <GitFork aria-hidden="true" size={15} />
                    {section.primaryCta}
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                  <a
                    href={site.contributing}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost"
                  >
                    <FileText aria-hidden="true" size={14} />
                    {section.secondaryCta}
                  </a>
                </div>

                <div className="mt-8 border-t border-line pt-4">
                  <p className="mono text-[8px] tracking-[0.13em] text-dim">
                    DATA FLOW / NO HARDCODED CONTENT
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="pipeline-step border-orange/30 text-orange">
                      <Database
                        aria-hidden="true"
                        size={9}
                        className="mr-1.5 inline-block align-[-1px]"
                      />
                      {section.pipeline[0]}
                    </span>
                    <ArrowRight
                      size={11}
                      className="text-dim"
                      aria-hidden="true"
                    />
                    <span className="pipeline-step">{section.pipeline[1]}</span>
                    <ArrowRight
                      size={11}
                      className="text-dim"
                      aria-hidden="true"
                    />
                    <span className="pipeline-step">{section.pipeline[2]}</span>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 self-start">
                <a
                  href={site.contributing}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="pit-card group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-9 w-9 items-center justify-center border border-orange/35 bg-orange/10 text-orange">
                      <GitPullRequest aria-hidden="true" size={15} />
                    </span>
                    <span className="mono text-[8px] tracking-[0.12em] text-dim">
                      01 / CODE
                    </span>
                  </div>
                  <h4 className="mt-4 text-sm font-semibold tracking-[-0.01em] text-ink">
                    {section.codeTitle}
                  </h4>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {section.codeBody}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.08em] text-orange">
                    EDIT JSON → PULL REQUEST
                    <ArrowUpRight
                      aria-hidden="true"
                      size={10}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>

                <a
                  href={`${site.github}/issues/new`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="pit-card group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-9 w-9 items-center justify-center border border-rb-blue/40 bg-rb-blue/10 text-[#93a1ff]">
                      <MessageSquarePlus aria-hidden="true" size={15} />
                    </span>
                    <span className="mono text-[8px] tracking-[0.12em] text-dim">
                      02 / ISSUE
                    </span>
                  </div>
                  <h4 className="mt-4 text-sm font-semibold tracking-[-0.01em] text-ink">
                    {section.issueTitle}
                  </h4>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {section.issueBody}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.08em] text-[#93a1ff]">
                    OPEN AN ISSUE
                    <ArrowUpRight
                      aria-hidden="true"
                      size={10}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 px-5 py-3 sm:px-8 lg:px-10">
              <span className="mono text-[8px] tracking-[0.1em] text-dim">
                MAINTAINED BY FANS / NOT AN OFFICIAL{" "}
                {stats.driver.team.toUpperCase()} PRODUCT
              </span>
              <span className="mono text-[8px] tracking-[0.1em] text-dim">
                LAST DATA SYNC / {stats.lastUpdated}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
