import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 right-5 z-30 grid h-11 w-11 place-items-center rounded-full bg-neutral-950 text-white shadow-lg transition duration-300 hover:-translate-y-0.5 ${show ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}><ArrowUp size={18} /></button>
  )
}
