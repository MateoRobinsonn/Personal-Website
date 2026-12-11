import type { ReactNode } from 'react'

type SectionHeadingProps = {
  index: string
  kicker: string
  title: ReactNode
  description?: string
}

export function SectionHeading({ index, kicker, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-500">
        <span className="text-brand-600 dark:text-brand-300">{index}</span>
        <span className="h-px w-8 bg-stone-300 dark:bg-white/15" />
        {kicker}
      </p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-stone-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-400">{description}</p>
      )}
    </div>
  )
}

/** Serif-italic accent used inside section titles. */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="font-serif text-[1.1em] font-normal italic tracking-normal text-brand-600 dark:text-brand-300">
      {children}
    </span>
  )
}
