import { ArrowDown } from 'lucide-react'
import { site } from '../config/site'
import { HeroArt } from './art/HeroArt'
import { ButtonLink } from './ButtonLink'
import { DiscordIcon } from './DiscordIcon'

export function Hero() {
  return (
    <section id="home" className="overflow-hidden border-b border-line">
      <div className="relative mx-auto flex max-w-7xl flex-col px-5 pt-14 sm:px-8 lg:min-h-[min(calc(100svh-4rem),54rem)] lg:justify-center lg:py-20">
        <div className="relative z-10 lg:max-w-[50%]">
          <h1 className="rise text-[clamp(3.25rem,7.4vw,6.75rem)] leading-[0.92] font-bold tracking-[-0.045em]">
            Open Source Paradise
          </h1>
          <p className="rise mt-6 max-w-md text-lg text-neutral-300 [animation-delay:90ms] sm:text-xl">
            Discover free Unity projects and bring your next game to life.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:180ms]">
            <ButtonLink href="#projects">
              Browse Projects <ArrowDown aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href={site.discordUrl} variant="outline">
              <DiscordIcon /> Join Discord
            </ButtonLink>
          </div>
        </div>
        <HeroArt className="rise mx-auto mt-10 w-full max-w-xl [animation-delay:120ms] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:h-[94%] lg:w-[54%] lg:max-w-none" />
      </div>
    </section>
  )
}
