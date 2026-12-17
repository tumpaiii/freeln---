import agendaOfferPhoto from '../assets/images/theme-agenda-offer.webp'
import agendaProspectsPhoto from '../assets/images/theme-agenda-prospects.webp'
import agendaPitchPhoto from '../assets/images/theme-agenda-pitch.webp'
import agendaFollowUpPhoto from '../assets/images/theme-agenda-follow-up.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './ui/Button'

const topics = ['Define your offer', 'Find prospects', 'Write your pitch', 'Plan your follow-up']
const agenda = [
  { title: topics[0], description: 'Define your service.\nShow who you help.', image: agendaOfferPhoto },
  { title: topics[1], description: 'Find businesses\nthat need your skills.', image: agendaProspectsPhoto },
  { title: topics[2], description: 'Write a personal\nfirst message.', image: agendaPitchPhoto },
  { title: topics[3], description: 'Plan your next\nclient follow-up.', image: agendaFollowUpPhoto },
]
export default function WorkshopAgenda({ showLesson }: { showLesson: (index: number) => void }) {
  const section = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = section.current!
    const stage = root.querySelector<HTMLElement>('.process-sticky')!
    const cards = stage.querySelectorAll<HTMLElement>('.process-card')
    const last = cards.length - 1
    let frame = 0
    let previous = -1

    function update() {
      frame = 0
      const bounds = root.getBoundingClientRect()
      const { paddingTop, paddingBottom } = getComputedStyle(root)
      const inset = parseFloat(paddingTop)
      const travel = bounds.height - inset - parseFloat(paddingBottom) - stage.offsetHeight
      let position: number
      if (getComputedStyle(stage).position === 'sticky' && travel > 0) {
        // Hold the completed last card briefly before releasing the sticky section.
        position = (-(bounds.top + inset) / travel) * (last + 0.5)
      } else {
        // In the flowing layout the card nearest the viewport centre is current.
        const first = cards[0].getBoundingClientRect()
        const pitch = cards[1].getBoundingClientRect().top - first.top
        position = (window.innerHeight / 2 - first.top - first.height / 2) / Math.max(pitch, 1)
      }

      position = Math.max(0, Math.min(last, position))
      if (position === previous) return
      root.style.setProperty('--agenda-position', String(position))
      root.style.setProperty('--agenda-fill', String((position + 1) / cards.length))
      if (Math.round(previous) !== Math.round(position)) setActive(Math.round(position))
      previous = position
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(root)
    observer.observe(stage)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <section ref={section} id="agenda" aria-labelledby="agenda-title" className="process-section overflow-clip bg-[#EDF1F7] bg-[radial-gradient(ellipse_at_95%_85%,#d4dfff,transparent_65%)] px-[5%] py-[var(--section-padding)] text-[#172236]">
      <div className="process-sticky mx-auto grid max-w-[1600px] items-start gap-[var(--section-gap)] sm:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
        <div className="process-intro max-w-[31rem]">
          <div>
            <h2 id="agenda-title" className="section-title">Find clients, step by step</h2>
            <p className="section-copy mt-5 max-w-[38ch]">Work through each step using a service you already offer or want to start selling.</p>
          </div>
          <a href="#takeaways" className="ui-button justify-self-start inline-flex items-center gap-6 px-5 py-3">
            See what you’ll take home
          </a>
        </div>
        <ol className="process-cards grid auto-rows-fr gap-3">
          {agenda.map((item, index) => (
            <li key={item.title} aria-current={index === active ? 'step' : undefined}
              style={{ '--step-index': index } as CSSProperties}
              className="process-card rounded-[20px] relative isolate overflow-hidden bg-[#172236] text-white">
              <img src={item.image} alt={`Workshop exercise: ${item.title}`} loading="lazy" decoding="async" className="process-image absolute inset-0 -z-20 size-full object-cover"/>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/20 to-black/30"/>
              <Button type="button" onClick={() => showLesson(index)} className="agenda-button flex size-full min-h-[inherit] cursor-pointer flex-col items-start justify-end p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white min-[1100px]:px-3 xl:px-4 xl:py-6">
                <span className="w-full">
                  <span className="block card-title">{item.title}</span>
                  <span className="mt-2 block card-copy text-white/95 whitespace-pre-line">{item.description}</span>
                </span>
              </Button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
