import { Reveal } from './Reveal'
import { Accent, SectionHeading } from './SectionHeading'

const LAYERS = [
  {
    label: 'Interface',
    title: 'Front end',
    body: 'Responsive, accessible UIs in React, Next.js, and React Native, styled with Tailwind and built to feel fast.',
    tech: 'React · Next.js · Tailwind',
  },
  {
    label: 'Services',
    title: 'Back end',
    body: 'REST APIs, auth, and background pipelines designed to be idempotent and to fail loudly, not silently.',
    tech: 'Node.js · NestJS · Workers',
  },
  {
    label: 'Data',
    title: 'Storage & cloud',
    body: 'Relational and document data, object storage, and CI/CD that keeps deploys boring.',
    tech: 'PostgreSQL · Firebase · R2/D1',
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading
          index="01"
          kicker="About"
          title={
            <>
              I like owning a feature <Accent>end to end</Accent>.
            </>
          }
          description="I'm a Computer Science student at the University of Washington. My recent work includes a document ingestion pipeline for a nonprofit, a storefront for my family's business, and a voice app that placed top 5 at HuskyHack. I'm happiest when I get to design the API, wire up the data, and still sweat the details of the UI."
        />
      </Reveal>

      <div className="grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-3 dark:border-white/[0.07] dark:bg-white/[0.07]">
        {LAYERS.map((layer, index) => (
          <Reveal key={layer.label} delayMs={index * 80} className="h-full">
            <div className="flex h-full flex-col bg-stone-50 p-6 sm:p-7 dark:bg-[#0f1112]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500">
                {String(index + 1).padStart(2, '0')} / {layer.label}
              </p>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-stone-900 dark:text-white">{layer.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{layer.body}</p>
              <p className="mt-6 font-mono text-xs text-brand-700 dark:text-brand-300">{layer.tech}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
