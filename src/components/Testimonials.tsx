import participantPortraits from '../assets/images/participant-portraits.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Card from './ui/Card'

const testimonialExamples = [
  { name: 'Nia Brooks', role: 'Freelance designer', deliverable: 'One-line offer', topic: 'Offer positioning', quote: 'I finally found a one-sentence way to explain what I do and who it’s for.' },
  { name: 'Elliot Parker', role: 'Independent copywriter', deliverable: 'Prospect shortlist', topic: 'Prospecting', quote: 'I came away with a short list of businesses I could reach out to, and a reason to contact each one.' },
  { name: 'Hannah Park', role: 'Freelance developer', deliverable: 'Personal pitch', topic: 'Outreach', quote: 'Starting with something I noticed about their business made my pitch easier to write.' },
  { name: 'Mateo Flores', role: 'Brand photographer', deliverable: 'Follow-up plan', topic: 'Follow-up', quote: 'Having a follow-up plan means I know what to do after I send the first email.' },
  { name: 'Anika Mehta', role: 'Independent consultant', deliverable: 'Discovery questions', topic: 'Discovery calls', quote: 'I left with better questions to ask before I put together a project proposal.' },
]
export default function Testimonials() {
  const testimonialMarkers = useRef<Array<HTMLDivElement | null>>([])
  const testimonialCards = useRef<Array<HTMLElement | null>>([])
  useEffect(() => {
    const stackMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0

    function updateCardScale() {
      frame = 0
      testimonialCards.current.forEach((card, index) => {
        const nextMarker = testimonialMarkers.current[index + 1]
        if (!card || !nextMarker) return

        if (!stackMotion.matches) {
          card.style.removeProperty('--stack-scale')
          return
        }

        const marker = nextMarker.getBoundingClientRect()
        const progress = (window.innerHeight - marker.top) / (window.innerHeight * 0.8 + marker.height)
        const scale = 1 - 0.03 * Math.min(1, Math.max(0, progress))
        card.style.setProperty('--stack-scale', String(scale))
      })
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateCardScale)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    stackMotion.addEventListener('change', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      stackMotion.removeEventListener('change', scheduleUpdate)
    }
  }, [])
  return (
      <section id="testimonials" aria-labelledby="testimonials-title" className="bg-black px-5 py-[var(--section-padding)] text-[#FAF9F6] sm:px-10">
        <header className="mx-auto mb-[var(--section-gap)] max-w-[68rem] text-center">
          <h2 id="testimonials-title" className="section-title testimonial-heading">In their words</h2>
          <p className="section-copy mt-5 text-[#FAF9F6]/70">Five fictional workshop profiles</p>
        </header>
        <div className="relative mx-auto max-w-[68rem] lg:pb-[24vh]">
          {testimonialExamples.map(({ name, role, deliverable, topic, quote }, index) => (
            <div key={topic} className="contents">
              <div ref={(marker) => { testimonialMarkers.current[index] = marker }} aria-hidden="true" className={index === 0 ? "h-0" : "h-6 lg:h-[30vh]"} />
              <Card
                ref={(card) => { testimonialCards.current[index] = card }}
                style={{ '--card-index': index } as CSSProperties}
                className="testimonial-card"
              >
                <div className="grid overflow-hidden rounded-[20px] bg-[#111] lg:min-h-[min(26rem,65svh)] lg:grid-cols-[16rem_minmax(0,1fr)] motion-safe:scale-[var(--stack-scale,1)]">
                  <figure className="relative h-[min(15rem,29svh)] overflow-hidden bg-[#172236] lg:h-auto">
                    <img
                      src={participantPortraits}
                      alt={`Illustrative participant portrait: ${name}`}
                      loading="lazy"
                      style={{ left: `-${index * 100}%` }}
                      className="absolute top-[40%] w-[500%] max-w-none -translate-y-[40%]"
                    />
                  </figure>
                  <div className="flex flex-col justify-between gap-4 p-5 sm:gap-8 sm:p-6 lg:px-12 lg:py-8">
                    <blockquote className="text-[clamp(1.25rem,2.1vw,1.5rem)] font-medium leading-[1.35] tracking-[-.025em]">“{quote}”</blockquote>
                    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-5">
                      <div>
                        <p className="card-title">{name}</p>
                        <p className="text-sm text-[#FAF9F6]/75">{role}</p>
                      </div>
                      <div className="sm:text-right">
                        <p className="card-title">{deliverable}</p>
                        <p className="mt-1 text-sm text-[#FAF9F6]/75">{topic}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>
  )
}
