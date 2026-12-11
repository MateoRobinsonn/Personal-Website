import { experience, pipelineStages } from '../data/resume'
import { Reveal } from './Reveal'
import { Accent, SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading
          index="02"
          kicker="Experience"
          title={
            <>
              Where I&apos;ve <Accent>shipped</Accent>.
            </>
          }
        />
      </Reveal>

      <ol className="relative space-y-14 border-l border-stone-200 pl-6 sm:space-y-16 sm:pl-10 md:border-none md:pl-0 dark:border-white/10">
        {experience.map((job, index) => (
          <li key={job.role + job.org} className="relative md:grid md:grid-cols-[220px_1fr] md:gap-12">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-stone-50 bg-brand-500 ring-1 ring-stone-300 sm:-left-[45px] md:hidden dark:border-[#0c0d0e] dark:bg-brand-300 dark:ring-white/20"
            />
            <Reveal>
              <p className="font-mono text-xs text-stone-500 dark:text-stone-500">{job.period}</p>
              <p className="mt-1 text-xs text-stone-400 dark:text-stone-600">{job.location}</p>
            </Reveal>

            <Reveal delayMs={60}>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-stone-900 md:mt-0 dark:text-white">
                {job.role}
                <span className="font-normal text-stone-400 dark:text-stone-500"> · </span>
                <span className="text-brand-700 dark:text-brand-300">{job.org}</span>
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">{job.summary}</p>

              <ul className="mt-5 max-w-2xl space-y-3">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-stone-400 dark:bg-stone-600" />
                    {bullet}
                  </li>
                ))}
              </ul>

              {index === 0 && <PipelineStages />}

              {job.stack && (
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-stone-200 bg-white px-2 py-1 font-mono text-[11px] text-stone-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-400"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Mini case study: the ingestion pipeline's stages, left to right. */
function PipelineStages() {
  return (
    <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-white/[0.07] dark:bg-white/[0.02]">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500">
        How the pipeline works
      </p>
      <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {pipelineStages.map((stage, index) => (
          <li key={stage.label} className="relative">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-50 font-mono text-[11px] font-semibold text-brand-700 dark:bg-brand-400/10 dark:text-brand-300">
                {index + 1}
              </span>
              <span className="text-sm font-semibold text-stone-900 dark:text-white">{stage.label}</span>
              {index < pipelineStages.length - 1 && (
                <span aria-hidden="true" className="ml-auto hidden h-px flex-1 bg-gradient-to-r from-stone-300 to-transparent lg:block dark:from-white/15" />
              )}
            </div>
            <p className="mt-2 font-mono text-[11px] text-brand-700 dark:text-brand-300">{stage.tech}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{stage.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
