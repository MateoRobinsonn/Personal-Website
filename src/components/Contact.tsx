import { profile } from '../data/resume'
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 pt-10 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-14 text-center sm:px-12 sm:py-20 dark:bg-[#131517] dark:ring-1 dark:ring-white/[0.07]">
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60 [--grid-line:rgb(255_255_255/0.06)]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-brand-400/20 blur-3xl"
          />

          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
              <span className="text-brand-300">05</span> · Contact
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">
              Let&apos;s build something{' '}
              <span className="font-serif text-[1.1em] font-normal italic tracking-normal text-brand-300">solid</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-stone-400">
              I&apos;m looking for internships and new-grad software engineering roles. Email is the fastest way
              to reach me.
            </p>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition-colors hover:bg-brand-100"
              >
                <MailIcon className="h-4 w-4" />
                {profile.email}
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                <DownloadIcon className="h-4 w-4" />
                Download Résumé
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-stone-400">
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
