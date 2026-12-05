import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedProjects from './components/FeaturedProjects'
import ProjectGrid from './components/ProjectGrid'
import ProjectDetail from './components/ProjectDetail'
import About from './components/About'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { Reveal } from './lib/reveal'
import { projects } from './data/projects'

const fromHash = () => { const m = window.location.hash.match(/^#project-(.+)$/); return m && projects.some((p) => p.id === m[1]) ? m[1] : null }

export default function App() {
  const [openId, setOpenId] = useState<string | null>(fromHash)
  const open = useCallback((id: string) => { setOpenId(id); history.replaceState(null, '', `#project-${id}`) }, [])
  const close = useCallback(() => { setOpenId(null); history.replaceState(null, '', window.location.pathname + '#projects') }, [])
  useEffect(() => { const h = () => setOpenId(fromHash()); window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h) }, [])
  const featured = projects.filter((p) => p.featured)
  const current = projects.find((p) => p.id === openId)
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="projects" className="border-t border-neutral-200">
          <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
            {featured.length > 0 && (
              <>
                <Reveal className="mb-14 sm:mb-20"><h2 className="font-mono text-sm text-neutral-500">Featured Projects</h2><p className="mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">The work I'd start with.</p></Reveal>
                <FeaturedProjects items={featured} onOpen={open} />
                <div className="my-24 h-px bg-neutral-200 sm:my-32" />
              </>
            )}
            <ProjectGrid onOpen={open} />
          </div>
        </section>
        <About />
        <TechStack />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      {current && <ProjectDetail key={current.id} project={current} onClose={close} />}
    </>
  )
}
