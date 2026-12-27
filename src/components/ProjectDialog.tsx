import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../config/projects'
import { DownloadButton } from './DownloadButton'
import { Thumbnail } from './Thumbnail'

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])

  // Closing through the element (not by unmounting) returns focus to the button that opened it.
  const close = () => ref.current?.close()

  const details = [
    ['Category', project.category],
    ['Unity version', project.unityVersion],
    ['Creator', project.creator],
    [
      'License',
      project.license ??
        'No license information has been provided. Check with the original creator before you reuse or redistribute this project.',
    ],
  ].filter(([, value]) => value)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="dialog-title"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-neutral-700 bg-card text-white"
    >
      <div className="relative">
        <Thumbnail project={project} />
        <button
          type="button"
          onClick={close}
          aria-label="Close details"
          className="absolute top-3 right-3 grid size-11 place-items-center rounded-lg border border-neutral-600 bg-black transition-colors hover:border-white"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="p-5 sm:p-8">
        <h2 id="dialog-title" className="text-3xl font-bold tracking-tight">
          {project.name}
        </h2>
        {project.description && <p className="mt-3 text-neutral-300">{project.description}</p>}
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {details.map(([label, value]) => (
            <div key={label} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <DownloadButton project={project} className="mt-6 w-full" />
      </div>
    </dialog>
  )
}
