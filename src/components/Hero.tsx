import { ArrowDown, Github } from 'lucide-react'
import Preview from './Preview'
import { btnDark, btnLight } from './ui'
import { projects } from '../data/projects'
import { tech } from '../data/tech'
import { site } from '../config/site'

const pos = [
  'left-0 top-0 w-[74%] -rotate-[5deg]',
  'right-0 top-[20%] w-[74%] rotate-[3deg]',
  'left-[8%] bottom-0 w-[74%] -rotate-[1deg]',
]

export default function Hero() {
  const shown = projects.slice(0, 3)
  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="dot-grid absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="rise inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 font-mono text-xs text-neutral-600">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500" style={{ animation: 'ping-soft 2s cubic-bezier(0,0,.2,1) infinite' }} /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            Project Showcase · {projects.length} projects
          </p>
          <h1 className="rise mt-6 text-[clamp(2.6rem,7vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-neutral-950" style={{ animationDelay: '.08s' }}>
            Turning Vision Into  <span className="text-neutral-400">Digital Reality.</span>
          </h1>
          <p className="rise mt-6 max-w-lg text-xl leading-relaxed text-neutral-600" style={{ animationDelay: '.16s' }}>A collection of digital projects, websites, and applications I've designed and developed.</p>
          <p className="rise mt-3 max-w-lg text-neutral-500" style={{ animationDelay: '.22s' }}>Each project below links to a live preview and its source code once available, along with what it does and how it was built.</p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '.3s' }}>
            <a href="#projects" className={btnDark}>Explore Projects <ArrowDown size={16} aria-hidden /></a>
            {site.github && <a href={site.github} target="_blank" rel="noopener noreferrer" className={btnLight}><Github size={16} aria-hidden /> GitHub</a>}
          </div>
          <dl className="rise mt-12 flex gap-10 border-t border-neutral-200 pt-6" style={{ animationDelay: '.4s' }}>
            {[[projects.length, 'Projects'], [tech.length, 'Technologies'], [projects.filter((p) => p.featured).length, 'Featured']].map(([n, l]) => (
              <div key={l}><dd className="text-3xl font-semibold tracking-tight">{n}</dd><dt className="mt-0.5 text-sm text-neutral-500">{l}</dt></div>
            ))}
          </dl>
        </div>
        <div className="rise relative mx-auto aspect-[5/4] w-full max-w-xl lg:col-span-6 lg:max-w-none" style={{ animationDelay: '.25s' }} aria-hidden>
          {shown.map((p, i) => (
            <div key={p.id} className={`absolute ${pos[i]} transition-transform duration-500 hover:z-10 hover:scale-[1.03]`}>
              <div className="floaty" style={{ animationDelay: `${i * -2}s` }}><Preview project={p} zoom={false} /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
