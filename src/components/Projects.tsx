import { projects, type Project } from '../data/resume'
import { onSpotlightMove } from '../hooks/useSpotlight'
import { ArrowUpRightIcon } from './icons'
import { Reveal } from './Reveal'
import { Accent, SectionHeading } from './SectionHeading'

const LAYER_LABELS: { key: keyof Project['layers']; label: string }[] = [
  { key: 'client', label: 'Client' },
  { key: 'server', label: 'Server' },
  { key: 'data', label: 'Data' },
]

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading
          index="03"
          kicker="Projects"
          title={
            <>
              Things I&apos;ve <Accent>built</Accent>, top to bottom.
            </>
          }
          description="Each project is broken down by layer, so you can see what ran in the client, on the server, and where the data lived."
        />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.name} delayMs={index * 90} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const link = project.links?.[0]

  return (
    <article
      onPointerMove={onSpotlightMove}
      className="spotlight group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 transition-[border-color,transform] duration-300 hover:border-stone-300 sm:p-7 lg:hover:-translate-y-1 dark:border-white/[0.07] dark:bg-[#111315] dark:hover:border-white/15"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] text-stone-400 dark:text-stone-500">{project.period}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-stone-900 dark:text-white">{project.name}</h3>
          <p className="mt-0.5 text-sm text-stone-500 dark:text-stone-400">{project.tagline}</p>
        </div>
        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} on ${link.label}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-stone-200 text-stone-500 transition-colors hover:border-stone-900 hover:bg-stone-900 hover:text-white dark:border-white/10 dark:text-stone-400 dark:hover:border-white dark:hover:bg-white dark:hover:text-stone-900"
          >
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        )}
      </div>

      <p className="mt-4 text-[13px] font-medium text-brand-700 dark:text-brand-300">{project.context}</p>

      <ul className="mt-4 flex-1 space-y-2.5">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            <span aria-hidden="true" className="mt-[9px] h-px w-2.5 shrink-0 bg-stone-400 dark:bg-stone-600" />
            {bullet}
          </li>
        ))}
      </ul>

      <dl className="mt-6 divide-y divide-stone-200/80 rounded-xl border border-stone-200/80 bg-stone-50/80 dark:divide-white/[0.06] dark:border-white/[0.06] dark:bg-white/[0.02]">
        {LAYER_LABELS.map(({ key, label }) => (
          <div key={key} className="flex gap-3 px-3.5 py-2.5">
            <dt className="w-12 shrink-0 font-mono text-[10px] uppercase leading-5 tracking-wider text-stone-400 dark:text-stone-500">
              {label}
            </dt>
            <dd className="font-mono text-xs leading-5 text-stone-700 dark:text-stone-300">{project.layers[key].join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
