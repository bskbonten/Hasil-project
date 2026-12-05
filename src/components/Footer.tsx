import { Github, Instagram, Linkedin } from 'lucide-react'
import { site } from '../config/site'

const nav = [['Home', '#home'], ['Projects', '#projects'], ['About', '#about'], ['Contact', '#contact']]
const soc = [{ l: 'GitHub', u: site.github, I: Github }, { l: 'Instagram', u: site.instagram, I: Instagram }, { l: 'LinkedIn', u: site.linkedin, I: Linkedin }].filter((s) => s.u)

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <p>© {new Date().getFullYear()} {site.name}</p>
      <ul className="flex gap-5">{nav.map(([l, h]) => <li key={l}><a href={h} className="transition-colors hover:text-neutral-950">{l}</a></li>)}</ul>
      <ul className="flex gap-3">{soc.map(({ l, u, I }) => <li key={l}><a href={u} target="_blank" rel="noopener noreferrer" aria-label={l} className="grid h-9 w-9 place-items-center rounded-full border border-neutral-200 transition hover:border-neutral-950 hover:text-neutral-950"><I size={16} /></a></li>)}</ul>
    </footer>
  )
}
