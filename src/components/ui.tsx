import type { ReactNode } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import type { Project, Status } from '../types/project'

const dot: Record<Status, string> = { Completed: 'bg-emerald-500', 'In Progress': 'bg-amber-500', Concept: 'bg-neutral-400' }
export function StatusChip({ status }: { status: Status }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 font-mono text-[11px] text-neutral-600"><i className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} />{status}</span>
}
export function Chips({ items, max = 99 }: { items: string[]; max?: number }) {
  if (!items.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.slice(0, max).map((t) => <li key={t} className="rounded-md bg-neutral-100 px-2 py-1 font-mono text-[11px] text-neutral-700">{t}</li>)}
      {items.length > max && <li className="rounded-md px-2 py-1 font-mono text-[11px] text-neutral-400">+{items.length - max}</li>}
    </ul>
  )
}
export const btnBase = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition active:scale-[.97]'
export const btnDark = `${btnBase} bg-neutral-950 text-white hover:bg-neutral-800`
export const btnLight = `${btnBase} border border-neutral-300 bg-white text-neutral-900 hover:border-neutral-900`

// Tombol disembunyikan otomatis bila URL kosong.
export function ProjectLinks({ p, size = 'md' }: { p: Pick<Project, 'liveUrl' | 'githubUrl'>; size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? '!px-4 !py-2 text-[13px]' : ''
  const out: ReactNode[] = []
  if (p.liveUrl) out.push(<a key="l" href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`${btnDark} ${s}`}><ExternalLink size={15} aria-hidden /> Live Preview</a>)
  if (p.githubUrl) out.push(<a key="g" href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={`${btnLight} ${s}`}><Github size={15} aria-hidden /> Source Code</a>)
  return out.length ? <>{out}</> : null
}
