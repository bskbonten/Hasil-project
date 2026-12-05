import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { X, Check } from 'lucide-react'
import Preview from './Preview'
import { Chips, ProjectLinks, StatusChip } from './ui'
import type { Project } from '../types/project'

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-3 border-t border-neutral-200 pt-6 sm:grid-cols-4"><h4 className="font-medium">{title}</h4><div className="text-neutral-600 sm:col-span-3">{children}</div></section>
)

export default function ProjectDetail({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const [closing, setClosing] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => { setClosing(true); setTimeout(onClose, 200) }, [onClose])
  useEffect(() => {
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    btn.current?.focus()
    const k = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', k)
    return () => { document.documentElement.style.overflow = prev; window.removeEventListener('keydown', k) }
  }, [close])
  const hasLinks = p.liveUrl || p.githubUrl
  return (
    <div className={`fixed inset-0 z-50 flex items-end justify-center bg-neutral-950/50 backdrop-blur-sm sm:items-center sm:p-6 ${closing ? 'fade-out' : 'fade-in'}`} onClick={close}>
      <div role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-white shadow-2xl sm:max-w-3xl sm:rounded-[28px] ${closing ? 'modal-out' : 'modal-in'}`}>
        <button ref={btn} onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 ring-1 ring-neutral-200 transition hover:bg-neutral-100"><X size={16} /></button>
        <div className="bg-neutral-100 p-5 pt-14 sm:p-8 sm:pt-12"><Preview project={p} zoom={false} /></div>
        <div className="space-y-8 p-6 sm:p-9">
          <header>
            <div className="flex flex-wrap items-center gap-3"><span className="font-mono text-xs text-neutral-500">{p.category}</span><StatusChip status={p.status} /></div>
            <h3 className="mt-3 text-4xl font-semibold tracking-tight">{p.title}</h3>
            <div className="mt-4"><Chips items={p.technologies} /></div>
            <div className="mt-6 flex flex-wrap gap-3">{hasLinks ? <ProjectLinks p={p} /> : <p className="rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-500">Live preview and source code links will be added soon.</p>}</div>
          </header>
          <Block title="Overview"><p className="leading-relaxed">{p.overview || p.description}</p></Block>
          {p.background && <Block title="Background"><p className="leading-relaxed">{p.background}</p></Block>}
          {p.goals && <Block title="Goals"><p className="leading-relaxed">{p.goals}</p></Block>}
          {p.features.length > 0 && <Block title="Key Features"><ul className="space-y-2">{p.features.map((f) => <li key={f} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-neutral-950" aria-hidden />{f}</li>)}</ul></Block>}
          {p.challenges && <Block title="Challenges"><p className="leading-relaxed">{p.challenges}</p></Block>}
          {p.solutions && <Block title="Solutions"><p className="leading-relaxed">{p.solutions}</p></Block>}
          {p.screenshots.length > 0 && <Block title="Screenshots"><div className="grid gap-3 sm:grid-cols-2">{p.screenshots.map((s, i) => <img key={s} src={s} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-neutral-200 object-cover object-top" />)}</div></Block>}
        </div>
      </div>
    </div>
  )
}
