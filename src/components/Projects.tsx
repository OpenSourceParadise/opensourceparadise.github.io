import { Search, SearchX } from 'lucide-react'
import { useState } from 'react'
import { projects, type Project } from '../config/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectDialog } from './ProjectDialog'

const ALL = 'All'
const categories = [ALL, ...new Set(projects.map((p) => p.category))]

function matches(project: Project, query: string) {
  const text = [project.name, project.category, project.description, project.creator].join(' ').toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word))
}

export function Projects() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL)
  const [selected, setSelected] = useState<Project | null>(null)

  const visible = projects.filter((p) => (category === ALL || p.category === category) && matches(p, query))

  const reset = () => {
    setQuery('')
    setCategory(ALL)
  }

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="reveal text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Free Unity Projects</h2>
      <p className="reveal mt-4 max-w-xl text-lg text-neutral-300">
        Explore our collection of free Unity projects, ready for you to download and customize.
      </p>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects"
            placeholder="Search projects"
            className="h-12 w-full rounded-lg border border-neutral-600 bg-card pr-3 pl-11 placeholder:text-muted hover:border-neutral-400"
          />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
              className="min-h-11 rounded-lg border border-line px-4 text-neutral-300 transition-colors hover:border-neutral-400 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="sr-only">
        {visible.length === 1 ? '1 project shown' : `${visible.length} projects shown`}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.id} className="reveal">
              <ProjectCard project={p} onDetails={() => setSelected(p)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-line px-6 py-20 text-center">
          <SearchX aria-hidden className="size-10 text-muted" />
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">No projects found</h3>
          <p className="mt-2 text-muted">Try another search or category.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 min-h-11 rounded-lg bg-white px-5 font-medium text-black transition-colors hover:bg-neutral-300"
          >
            Show all projects
          </button>
        </div>
      )}

      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
