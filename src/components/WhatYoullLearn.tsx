import lessonOfferPhoto from '../assets/images/theme-lesson-offer.webp'
import lessonProspectsPhoto from '../assets/images/theme-lesson-prospects.webp'
import lessonPitchPhoto from '../assets/images/theme-lesson-pitch.webp'
import lessonFollowUpPhoto from '../assets/images/theme-lesson-follow-up.webp'
import lessonDiscoveryPhoto from '../assets/images/theme-lesson-discovery.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './ui/Button'

export const lessons = [
  ['Define your offer', 'Write one sentence that explains who you help, what service you offer, and what result the client can expect.'],
  ['Find good-fit prospects', 'Look for businesses with a visible problem your service can solve, then build a shortlist with a reason to contact each one.'],
  ['Write a personal pitch', 'Open with a specific observation, share one useful idea, and end with a question that’s easy to answer.'],
  ['Follow up with a reason', 'Add something useful to the conversation and track when each prospect is due for a follow-up.'],
  ['Run a discovery call', 'Ask about scope, budget, and timing, then agree on a clear next step.'],
]
const lessonImages = [lessonOfferPhoto, lessonProspectsPhoto, lessonPitchPhoto, lessonFollowUpPhoto, lessonDiscoveryPhoto]
export default function WhatYoullLearn({ showLesson }: { showLesson: (index: number) => void }) {
  const lessonCards = useRef<Array<HTMLButtonElement | null>>([])
  const [activeLesson, setActiveLesson] = useState(0)
  useEffect(() => {
    let frame = 0
    const updateActive = () => {
      frame = 0
      // The card closest to the upper-middle of the viewport becomes active.
      // This works in both directions and with touch, keyboard and anchor navigation.
      const target = window.innerHeight * 0.43
      let nearest = 0
      let distance = Infinity
      lessonCards.current.forEach((card, index) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const next = Math.abs(rect.top + rect.height / 2 - target)
        if (next < distance) { nearest = index; distance = next }
      })
      setActiveLesson(nearest)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateActive)
    }
    const observer = new ResizeObserver(schedule)
    lessonCards.current.forEach(card => { if (card) observer.observe(card) })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return (
      <section id="what-youll-learn" aria-labelledby="lessons-title" className="lesson-section relative z-[1] bg-white px-[4%] py-[var(--section-padding)] text-black">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-[var(--section-gap)] md:grid md:grid-cols-[minmax(0,.3fr)_minmax(0,.7fr)] md:items-start">
          <h2 id="lessons-title" className="section-title lesson-heading">
            What you’ll learn
          </h2>
          <div className="lesson-stack grid min-w-0 gap-4">
            {lessons.map(([title], index) => (
              <Button type="button" key={title} ref={(card) => { lessonCards.current[index] = card }} aria-current={index === activeLesson ? 'step' : undefined} data-active={index === activeLesson} onClick={() => showLesson(index)} className="lesson-card rounded-[20px] group relative isolate flex cursor-pointer flex-col overflow-hidden bg-[#EDF1F7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254FE0] md:min-h-[max(9rem,15vw)] md:flex-row md:gap-[1.5vw]">
                <span className="relative block h-[60vw] w-full shrink-0 overflow-hidden md:h-auto md:w-[min(16.5vw,280px)]">
                  <img src={lessonImages[index]} alt={`Freelancing lesson: ${title}`} width="800" height="800" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.045] motion-reduce:transition-none" />
                </span>
                <span className="relative flex min-w-0 flex-1 flex-col justify-center gap-5 px-5 py-4 transition-colors md:px-0 md:py-[1.5vw] md:pr-5">
                  <span className="card-title">{title}</span>
                </span>
              </Button>
            ))}
          </div>
        </div>
      </section>
  )
}
