import { profile } from '../data/resume'
import { ArrowDownIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons'
import { PipelineCard } from './PipelineCard'

const socialLink =
  'inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-white'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-300/25 blur-3xl dark:bg-brand-500/10"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pb-28 lg:pt-24">
        <div>
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/70 py-1 pl-2 pr-3 text-xs font-medium text-stone-600 opacity-0 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-300">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-brand-400" />
            {profile.availability}
          </p>

          <h1
            className="animate-fade-up mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.035em] text-stone-900 opacity-0 sm:text-6xl dark:text-white"
            style={{ animationDelay: '80ms' }}
          >
            Interfaces people enjoy,{' '}
            <span className="font-serif text-[1.08em] font-normal italic tracking-normal text-brand-600 dark:text-brand-300">
              systems
            </span>{' '}
            that hold up.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-stone-600 opacity-0 sm:text-lg dark:text-stone-400"
            style={{ animationDelay: '160ms' }}
          >
            I&apos;m {profile.name.split(' ')[0]}, a {profile.tagline}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-3 opacity-0"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-stone-900/10 transition-colors hover:bg-stone-800 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-200"
            >
              See my work
              <ArrowDownIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-5 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-900 dark:border-white/15 dark:bg-transparent dark:text-stone-100 dark:hover:border-white"
            >
              <DownloadIcon className="h-4 w-4" />
              Résumé
            </a>

            <div className="flex items-center gap-0.5 sm:ml-2">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialLink}>
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialLink}>
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className={socialLink}>
                <MailIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="animate-fade-up opacity-0" style={{ animationDelay: '320ms' }}>
          <PipelineCard />
        </div>
      </div>
    </section>
  )
}
