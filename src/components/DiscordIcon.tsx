import { DISCORD_PATH } from './art/paths'

export function DiscordIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={DISCORD_PATH} />
    </svg>
  )
}
