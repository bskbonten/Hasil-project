import { useState } from 'react'
import type { Project } from '../types/project'

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const bar = (w: string, dark = false, h = 'h-2') => <div className={`${h} ${w} rounded-full ${dark ? 'bg-neutral-900' : 'bg-neutral-200'}`} />

// Pratinjau abstrak otomatis (wireframe) bila thumbnail belum ada. Tiap project mendapat layout berbeda.
function Wireframe({ id, title }: { id: string; title: string }) {
  const v = hash(id) % 3
  const nav = (
    <div className="flex items-center justify-between">
      <span className="text-[9px] font-semibold tracking-tight text-neutral-900">{title}</span>
      <div className="flex items-center gap-1.5">{bar('w-6')}{bar('w-6')}{bar('w-6')}<div className="h-3 w-8 rounded-full bg-neutral-900" /></div>
    </div>
  )
  return (
    <div className="flex h-full w-full flex-col gap-3 bg-white p-3 sm:p-4">
      {v === 0 && (<>
        {nav}
        <div className="grid flex-1 grid-cols-5 items-center gap-3">
          <div className="col-span-3 space-y-2">{bar('w-11/12', true, 'h-3')}{bar('w-8/12', true, 'h-3')}{bar('w-10/12')}{bar('w-7/12')}<div className="mt-2 h-4 w-16 rounded-full bg-neutral-900" /></div>
          <div className="col-span-2 h-full rounded-lg bg-gradient-to-br from-neutral-200 to-neutral-100" />
        </div>
        <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-8 rounded-md border border-neutral-200 bg-neutral-50" />)}</div>
      </>)}
      {v === 1 && (<>
        {nav}
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">{bar('w-9/12', true, 'h-3')}{bar('w-6/12', true, 'h-3')}{bar('w-7/12')}<div className="mt-2 h-4 w-20 rounded-full bg-neutral-900" /></div>
        <div className="h-10 rounded-lg bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200" />
      </>)}
      {v === 2 && (
        <div className="flex h-full gap-3">
          <div className="hidden w-1/5 flex-col gap-2 border-r border-neutral-100 pr-3 sm:flex"><span className="text-[9px] font-semibold text-neutral-900">{title}</span>{bar('w-full')}{bar('w-4/5')}{bar('w-3/5')}</div>
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex items-center justify-between">{bar('w-1/4', true, 'h-3')}<div className="h-3 w-8 rounded-full bg-neutral-900" /></div>
            <div className="grid flex-1 grid-cols-3 gap-2">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className={`rounded-md border border-neutral-200 ${i === 0 ? 'col-span-2 bg-gradient-to-br from-neutral-200 to-neutral-50' : 'bg-neutral-50'}`} />)}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export function Browser({ children, label, className = '' }: { children: React.ReactNode; label: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_0_rgba(0,0,0,.04),0_20px_50px_-20px_rgba(0,0,0,.25)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden><i className="h-2.5 w-2.5 rounded-full bg-neutral-300" /><i className="h-2.5 w-2.5 rounded-full bg-neutral-300" /><i className="h-2.5 w-2.5 rounded-full bg-neutral-300" /></div>
        <div className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center font-mono text-[11px] text-neutral-500 ring-1 ring-neutral-200">{label}</div>
        <span className="w-9" aria-hidden />
      </div>
      <div className="aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  )
}

export default function Preview({ project, className = '', zoom = true }: { project: Pick<Project, 'id' | 'title' | 'thumbnail'>; className?: string; zoom?: boolean }) {
  const [bad, setBad] = useState(false)
  return (
    <Browser label={`~/projects/${project.id}`} className={className}>
      <div className={`h-full w-full ${zoom ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]' : ''}`}>
        {project.thumbnail && !bad
          ? <img src={project.thumbnail} alt={`${project.title} website preview`} loading="lazy" onError={() => setBad(true)} className="h-full w-full object-cover object-top" />
          : <Wireframe id={project.id} title={project.title} />}
      </div>
    </Browser>
  )
}
