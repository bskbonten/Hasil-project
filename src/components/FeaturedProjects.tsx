import Preview from './Preview'
import { Chips, ProjectLinks, StatusChip, btnLight } from './ui'
import { Reveal } from '../lib/reveal'
import type { Project } from '../types/project'

export default function FeaturedProjects({ items, onOpen }: { items: Project[]; onOpen: (id: string) => void }) {
  if (!items.length) return null
  return (
    <div className="space-y-20 sm:space-y-28">
      {items.map((p, i) => (
        <Reveal key={p.id}>
          <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <button onClick={() => onOpen(p.id)} aria-label={`Open ${p.title} details`} className={`group text-left lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
              <Preview project={p} className="transition-shadow duration-500 group-hover:shadow-[0_30px_70px_-25px_rgba(0,0,0,.35)]" />
            </button>
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center gap-3"><span className="font-mono text-sm text-neutral-400">{String(i + 1).padStart(2, '0')}</span><span className="h-px w-8 bg-neutral-300" /><span className="font-mono text-xs text-neutral-500">{p.category}</span></div>
              <h3 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-neutral-600">{p.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3"><StatusChip status={p.status} /></div>
              <div className="mt-5"><Chips items={p.technologies} /></div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => onOpen(p.id)} className={btnLight}>View Details</button>
                <ProjectLinks p={p} />
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}
