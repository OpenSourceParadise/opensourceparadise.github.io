import { site } from '../config/site'
import { DISCORD_PATH } from './art/paths'
import { ButtonLink } from './ButtonLink'
import { DiscordIcon } from './DiscordIcon'

export function DiscordSection() {
  if (!site.discordUrl) return null
  return (
    <section id="discord" className="overflow-hidden border-y border-line bg-card">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 pt-20 sm:px-8 lg:grid-cols-2 lg:pt-24">
        <div className="reveal lg:pb-24">
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-balance sm:text-5xl">
            Looking for More Unity Projects?
          </h2>
          <p className="mt-5 max-w-lg text-lg text-neutral-300">
            Join our Discord server for more Unity projects, development tools, exclusive releases, updates, and
            community support.
          </p>
          <ButtonLink href={site.discordUrl} className="mt-8">
            <DiscordIcon /> Join Our Discord
          </ButtonLink>
        </div>
        <svg viewBox="0 0 600 330" aria-hidden="true" className="mx-auto w-full max-w-xl">
          <circle cx="300" cy="300" r="290" fill="#fff" />
          <path d={DISCORD_PATH} transform="translate(198 32) scale(8.5)" fill="#101010" />
          {[252, 280, 308].map((y, i) => (
            <rect key={y} y={y} width="600" height={7 + i * 4} fill="#101010" />
          ))}
        </svg>
      </div>
    </section>
  )
}
