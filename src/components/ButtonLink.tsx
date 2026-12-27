import type { ReactNode } from 'react'

const styles = {
  solid: 'bg-white text-black hover:bg-neutral-300',
  outline: 'border border-neutral-600 bg-black text-white hover:border-white',
}

interface Props {
  href: string
  children: ReactNode
  variant?: keyof typeof styles
  className?: string
  label?: string
}

/** Link styled as a button. Renders nothing when its link is not configured. */
export function ButtonLink({ href, children, variant = 'solid', className = '', label }: Props) {
  if (!href) return null
  const external = !href.startsWith('#')
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 font-medium whitespace-nowrap transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
