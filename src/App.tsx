import { About } from './components/About'
import { DiscordSection } from './components/DiscordSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

export function App() {
  return (
    <>
      <a
        href="#projects"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-white px-4 py-2 font-medium text-black focus:translate-y-0"
      >
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <DiscordSection />
        <About />
      </main>
      <Footer />
    </>
  )
}
