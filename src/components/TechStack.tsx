import { tech } from '../data/tech'
import { brandIcons } from '../data/brandIcons'
import { Reveal } from '../lib/reveal'

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-neutral-200">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-28">
        <Reveal><h2 className="font-mono text-sm text-neutral-500">Technology Stack</h2><p className="mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">Tools I have actually built with.</p></Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3 lg:grid-cols-5">
          {tech.map((t) => {
            const b = brandIcons[t.brand]
            return (
              <li key={t.name} className="group flex flex-col items-center gap-4 bg-white px-4 py-9 transition-colors hover:bg-neutral-50">
                {b && <svg viewBox="0 0 24 24" className="h-9 w-9 transition duration-300 group-hover:scale-110" style={{ '--c': b.hex } as React.CSSProperties} aria-hidden><path d={b.path} className="fill-neutral-400 transition-colors duration-300 group-hover:[fill:var(--c)]" /></svg>}
                <span className="text-sm font-medium text-neutral-700">{t.name}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
