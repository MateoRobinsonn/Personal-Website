import { useEffect, useState } from 'react'
import { profile } from '../data/resume'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { DownloadIcon, MenuIcon, MoonIcon, SunIcon, XIcon } from './icons'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
const SECTION_IDS = NAV_LINKS.map((link) => link.id)

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const iconButton =
    'inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-white'

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-stone-200/80 bg-stone-50/80 backdrop-blur-lg dark:border-white/[0.06] dark:bg-[#0c0d0e]/80'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-stone-900 dark:text-white"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-stone-900 font-mono text-[11px] font-bold text-stone-50 transition-transform group-hover:-rotate-6 dark:bg-white dark:text-stone-900">
            MR
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-stone-200/80 bg-white/60 p-1 dark:border-white/[0.08] dark:bg-white/[0.03]">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={profile.resumeUrl}
            download
            className="mr-1 hidden items-center gap-1.5 rounded-full border border-stone-300 px-3.5 py-1.5 text-[13px] font-medium text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900 sm:inline-flex dark:border-white/15 dark:text-stone-200 dark:hover:border-white dark:hover:text-white"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Résumé
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className={iconButton}
          >
            {theme === 'dark' ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className={`${iconButton} md:hidden`}
          >
            {menuOpen ? <XIcon className="h-[18px] w-[18px]" /> : <MenuIcon className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0 overflow-hidden" inert={!menuOpen}>
          <ul className="flex flex-col px-5 pb-4 pt-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between border-b border-stone-200/70 py-3.5 text-[15px] font-medium dark:border-white/[0.06] ${
                    active === link.id ? 'text-brand-600 dark:text-brand-300' : 'text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-stone-900 py-3 text-sm font-semibold text-white dark:bg-white dark:text-stone-900"
              >
                <DownloadIcon className="h-4 w-4" />
                Download Résumé
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
