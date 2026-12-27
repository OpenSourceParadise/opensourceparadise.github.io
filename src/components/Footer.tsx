import { site } from '../config/site'
import { Brand } from './Brand'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Unity Projects' },
  { href: site.discordUrl, label: 'Discord' },
  { href: site.contactUrl, label: 'Contact' },
  { href: site.reportUrl, label: 'Report Content' },
].filter((l) => l.href)

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Brand />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(!l.href.startsWith('#') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="py-2 text-neutral-300 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-8 text-sm text-muted">Copyright &copy; 2026 Open Source Paradise</p>
      </div>
    </footer>
  )
}
