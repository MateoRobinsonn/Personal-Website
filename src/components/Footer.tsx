import { profile } from '../data/resume'

export function Footer() {
  return (
    <footer className="border-t border-stone-200 px-5 py-8 sm:px-8 dark:border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-500">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed & built with React, TypeScript, and Tailwind CSS.
        </p>
        <a
          href="https://github.com/MateoRobinsonn/Personal-Website"
          target="_blank"
          rel="noreferrer"
          className="font-mono transition-colors hover:text-brand-600 dark:hover:text-brand-400"
        >
          View source
        </a>
      </div>
    </footer>
  )
}
