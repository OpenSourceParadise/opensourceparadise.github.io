import { Download } from 'lucide-react'
import type { Project } from '../config/projects'
import { ButtonLink } from './ButtonLink'

export function DownloadButton({ project, className = '' }: { project: Project; className?: string }) {
  if (!project.downloadUrl) {
    return (
      <span
        className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-5 text-muted ${className}`}
      >
        Download unavailable
      </span>
    )
  }
  return (
    <ButtonLink href={project.downloadUrl} className={className} label={`Download ${project.name} (opens in a new tab)`}>
      <Download aria-hidden className="size-4" /> Download
    </ButtonLink>
  )
}
