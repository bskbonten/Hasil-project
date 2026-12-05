import { ArrowUpRight } from 'lucide-react'
import Preview from './Preview'
import { Chips, ProjectLinks, StatusChip } from './ui'
import type { Project } from '../types/project'

export default function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,.3)]">
      <button onClick={() => onOpen(p.id)} aria-label={`Open ${p.title} details`} className="block text-left"><Preview project={p} className="!shadow-none" /></button>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <div className="flex items-center justify-between gap-3"><span className="font-mono text-xs text-neutral-500">{p.category}</span><StatusChip status={p.status} /></div>
        <h3 className="mt-3"><button onClick={() => onOpen(p.id)} className="inline-flex items-center gap-1.5 text-left text-xl font-semibold tracking-tight">{p.title}<ArrowUpRight size={17} className="text-neutral-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-950" aria-hidden /></button></h3>
        <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{p.description}</p>
        <div className="mt-4"><Chips items={p.technologies} max={4} /></div>
        {(p.liveUrl || p.githubUrl) && <div className="mt-auto flex flex-wrap gap-2 pt-5"><ProjectLinks p={p} size="sm" /></div>}
      </div>
    </article>
  )
}
