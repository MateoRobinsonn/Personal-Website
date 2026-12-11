import { education, skills } from '../data/resume'
import { Reveal } from './Reveal'
import { Accent, SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading
          index="04"
          kicker="Skills & Education"
          title={
            <>
              The <Accent>toolbox</Accent>.
            </>
          }
        />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <Reveal>
        <dl className="divide-y divide-stone-200 border-y border-stone-200 dark:divide-white/[0.07] dark:border-white/[0.07]">
          {skills.map((group) => (
            <div key={group.category} className="grid gap-3 py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-stone-500 sm:pt-1.5 dark:text-stone-500">
                  {group.category}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[13px] text-stone-700 transition-colors hover:border-brand-400 hover:text-brand-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-300 dark:hover:border-brand-300/50 dark:hover:text-brand-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
            </div>
          ))}
        </dl>
        </Reveal>

        <div>
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-500">Education</h3>
          </Reveal>
          <Reveal delayMs={80}>
          <ul className="mt-5 space-y-4">
            {education.map((entry) => (
                <li key={entry.school} className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-white/[0.07] dark:bg-white/[0.02]">
                  <p className="font-mono text-[11px] text-stone-400 dark:text-stone-500">{entry.period}</p>
                  <p className="mt-2 font-semibold text-stone-900 dark:text-white">{entry.school}</p>
                  <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">{entry.degree}</p>
                  <p className="mt-1 text-xs text-stone-400 dark:text-stone-500">{entry.location}</p>
                </li>
            ))}
          </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
