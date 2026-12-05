import { useEffect, useState } from 'react'
import { Github, Menu, X } from 'lucide-react'
import { site } from '../config/site'

const links = [{ id: 'home', label: 'Home' }, { id: 'projects', label: 'Projects' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' }]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8)
    f(); window.addEventListener('scroll', f, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach((l) => { const el = document.getElementById(l.id); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])
  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${solid ? 'border-b border-neutral-200/80 bg-white/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-neutral-950 font-mono text-xs text-white" aria-hidden>F</span>{site.brand}
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined} className={`rounded-full px-4 py-2 text-sm transition-colors ${active === l.id ? 'bg-neutral-100 text-neutral-950' : 'text-neutral-500 hover:text-neutral-950'}`}>{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {site.github && <a href={site.github} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800 active:scale-[.97] sm:inline-flex"><Github size={15} aria-hidden /> GitHub</a>}
          <button onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="rounded-full p-2.5 md:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      <div className={`grid transition-all duration-300 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden px-5">
          {links.map((l) => <li key={l.id} className="border-t border-neutral-200"><a href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-4 text-lg">{l.label}</a></li>)}
          {site.github && <li className="border-t border-neutral-200 py-4"><a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lg"><Github size={18} /> GitHub</a></li>}
        </ul>
      </div>
    </header>
  )
}
