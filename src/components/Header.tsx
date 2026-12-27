import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { site } from '../config/site'
import { Brand } from './Brand'
import { ButtonLink } from './ButtonLink'
import { DiscordIcon } from './DiscordIcon'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Unity Projects' },
  { href: '#about', label: 'About' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-black/75 backdrop-blur-md"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-2 text-sm text-neutral-300 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
          <ButtonLink href={site.discordUrl} className="text-sm">
            <DiscordIcon /> Join Discord
          </ButtonLink>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-11 place-items-center md:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-y border-line bg-black px-5 pt-2 pb-5 sm:px-8 md:hidden"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg">
              {l.label}
            </a>
          ))}
          <ButtonLink href={site.discordUrl} className="mt-3 w-full">
            <DiscordIcon /> Join Discord
          </ButtonLink>
        </nav>
      )}
    </header>
  )
}
