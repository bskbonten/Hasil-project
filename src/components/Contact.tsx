import { Github, Instagram, Linkedin, Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import { Reveal } from '../lib/reveal'
import { site, waUrl, mailUrl } from '../config/site'

const items = [
  { label: 'GitHub', url: site.github, icon: Github },
  { label: 'Instagram', url: site.instagram, icon: Instagram },
  { label: 'LinkedIn', url: site.linkedin, icon: Linkedin },
  { label: 'WhatsApp', url: waUrl, icon: MessageCircle },
  { label: 'Email', url: mailUrl, icon: Mail },
].filter((i) => i.url)

export default function Contact() {
  return (
    <section id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-neutral-950 px-6 py-20 text-white sm:px-12 sm:py-28">
        <div className="dot-grid-dark absolute inset-0" aria-hidden />
        <Reveal className="relative">
          <h2 className="max-w-3xl text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">Have a Project <span className="text-neutral-500">in Mind?</span></h2>
          <p className="mt-6 max-w-lg text-lg text-neutral-400">Open to ideas, collaborations, and conversations. Pick whichever channel suits you.</p>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(({ label, url, icon: I }) => (
              <li key={label}>
                <a href={url} target={url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-white/30 hover:bg-white/10">
                  <span className="flex items-center gap-3"><I size={19} aria-hidden />{label}</span>
                  <ArrowUpRight size={17} className="text-neutral-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
