import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently in the middle band of the viewport,
 * for highlighting the matching nav link. Uses one IntersectionObserver rather
 * than a scroll listener.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      // A thin band around 40% of the viewport height decides which section "owns" the screen.
      { rootMargin: '-40% 0px -55% 0px' },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}
