import type { Project } from '../config/projects'
import { DownloadButton } from './DownloadButton'
import { Thumbnail } from './Thumbnail'

export function ProjectCard({ project, onDetails }: { project: Project; onDetails: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-neutral-500">
      <div className="relative">
        <Thumbnail project={project} className="group-hover:scale-[1.04]" />
        <span className="absolute top-3 right-3 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-black">FREE</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-1 text-muted">{project.category}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <DownloadButton project={project} className="flex-1" />
          <button
            type="button"
            onClick={onDetails}
            aria-haspopup="dialog"
            aria-label={`View Details for ${project.name}`}
            className="min-h-11 flex-1 rounded-lg border border-neutral-600 px-4 font-medium whitespace-nowrap transition-colors hover:border-white"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  )
}
