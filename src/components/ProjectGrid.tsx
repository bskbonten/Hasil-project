import { useState } from 'react'
import { FolderOpen } from 'lucide-react'
import ProjectCard from './ProjectCard'
import { Reveal } from '../lib/reveal'
import { categories, projects } from '../data/projects'

export default function ProjectGrid({ onOpen }: { onOpen: (id: string) => void }) {
  const [cat, setCat] = useState<(typeof categories)[number]>('All Projects')
  const list = projects.filter((p) => cat === 'All Projects' || p.category === cat)
  const count = (c: string) => (c === 'All Projects' ? projects.length : projects.filter((p) => p.category === c).length)
  return (
    <div>
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">All Projects</h3>
          <div className="-mx-5 flex max-w-full gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist" aria-label="Project categories">
            {categories.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${cat === c ? 'border-neutral-950 bg-neutral-950 text-white' : count(c) ? 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900' : 'border-neutral-200 bg-white text-neutral-400 hover:border-neutral-400'}`}>
                {c} <span className={`ml-1 font-mono text-xs ${cat === c ? 'text-white/60' : 'text-neutral-400'}`}>{count(c)}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
      {list.length ? (
        <div key={cat} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <div key={p.id} className="rise" style={{ animationDelay: `${i * 60}ms` }}><ProjectCard project={p} onOpen={onOpen} /></div>)}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-16 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-neutral-500 ring-1 ring-neutral-200"><FolderOpen size={22} aria-hidden /></span>
          <p className="mt-5 text-lg font-medium">{projects.length ? 'No projects in this category yet' : 'Projects are on the way'}</p>
          <p className="mt-1 max-w-sm text-neutral-500">{projects.length ? 'New work lands here as it ships. Meanwhile, browse everything else.' : 'This showcase will fill up as projects are added.'}</p>
          {projects.length > 0 && <button onClick={() => setCat('All Projects')} className="mt-6 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">Show all projects</button>}
        </div>
      )}
    </div>
  )
}
