import { GraduationCap, MapPin, Compass, Hammer, BookOpen } from 'lucide-react'
import { Reveal } from '../lib/reveal'
import { site } from '../config/site'

const steps = [
  { icon: BookOpen, title: 'Learn', text: 'Picking up new technologies and understanding how they work.' },
  { icon: Compass, title: 'Explore', text: 'Testing ideas and trying approaches I have not used before.' },
  { icon: Hammer, title: 'Build', text: 'Turning those ideas into real, working projects.' },
]

export default function About() {
  return (
    <section id="about" className="border-t border-neutral-200 bg-neutral-50/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-32">
        <Reveal className="lg:col-span-7">
          <h2 className="font-mono text-sm text-neutral-500">About</h2>
          <p className="mt-6 text-3xl font-medium leading-[1.25] tracking-tight sm:text-[2.6rem]">
            I'm a vocational high school student interested in software development and digital technology. <span className="text-neutral-400">I enjoy learning new technologies, exploring ideas, and turning them into real-world projects.</span>
          </p>
          <ul className="mt-8 flex flex-wrap gap-3 text-sm text-neutral-600">
            <li className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2"><MapPin size={15} aria-hidden />{site.location}</li>
            <li className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2"><GraduationCap size={15} aria-hidden />Vocational high school student</li>
          </ul>
        </Reveal>
        <ol className="space-y-4 lg:col-span-5 lg:pt-14">
          {steps.map(({ icon: I, title, text }, i) => (
            <Reveal key={title} delay={i * 90}>
              <li className="flex gap-5 rounded-2xl border border-neutral-200 bg-white p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-neutral-950 text-white"><I size={19} aria-hidden /></span>
                <div><p className="font-semibold">{title}</p><p className="mt-1 text-neutral-600">{text}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
