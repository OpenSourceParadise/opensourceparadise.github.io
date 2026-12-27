import { useState } from 'react'
import type { Project } from '../config/projects'
import { site } from '../config/site'
import { asset } from '../lib/asset'

/** Project image with a loading placeholder, falling back to the logo if it is missing. */
export function Thumbnail({ project, className = '' }: { project: Project; className?: string }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>(project.thumbnail ? 'loading' : 'failed')

  return (
    <div className={`relative aspect-[8/5] overflow-hidden bg-raised ${state === 'loading' ? 'animate-pulse' : ''}`}>
      {state === 'failed' ? (
        <div data-fallback className="grid size-full place-items-center">
          <img src={asset(site.logo)} alt="" className="w-1/3 opacity-60" />
        </div>
      ) : (
        <img
          src={asset(`thumbnails/${project.thumbnail}`)}
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
          className={`size-full object-cover transition duration-500 ${state === 'ready' ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      )}
    </div>
  )
}
