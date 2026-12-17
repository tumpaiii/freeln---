import averyPortrait from '../assets/images/speaker-avery.webp'
import marcusPortrait from '../assets/images/speaker-marcus.webp'
import mayaPortrait from '../assets/images/speaker-maya.webp'
import danielPortrait from '../assets/images/speaker-daniel.webp'
import priyaPortrait from '../assets/images/speaker-priya.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './ui/Button'

const speakerSummaries = [
  'Helps clarify your offer\nand attract ideal clients.',
  'Finds suitable prospects\nand builds a focused pipeline.',
  'Coaches personal outreach\nand thoughtful client pitches.',
  'Guides client follow-ups\nand relationship building.',
  'Coaches discovery calls\nand clear next steps.',
]

const speakers = [
  { name: 'Avery Bennett', role: 'Founder & client acquisition strategist', portrait: averyPortrait },
  { name: 'Marcus Reed', role: 'Lead generation strategist', portrait: marcusPortrait },
  { name: 'Maya Chen', role: 'Freelance outreach coach', portrait: mayaPortrait },
  { name: 'Daniel Rivera', role: 'Client relationship strategist', portrait: danielPortrait },
  { name: 'Priya Shah', role: 'Discovery call coach', portrait: priyaPortrait },
]
export default function Facilitators() {
  const [facilitatorSlide, setFacilitatorSlide] = useState(0)
  const facilitatorTouch = useRef<{ x: number; y: number } | null>(null)
  return (
      <section id="facilitator" aria-label="Meet your facilitators" aria-roledescription="carousel" className="bg-[#172236] px-5 py-[var(--section-padding)] text-[#FAF9F6] sm:px-10">
        <div className="relative mx-auto max-w-[1440px]">
          <div
            className="grid touch-pan-y touch-pinch-zoom items-start gap-[var(--section-gap)] lg:grid-cols-[minmax(0,min(42%,528px))_minmax(0,1fr)]"
            onTouchStart={({ touches }) => {
              facilitatorTouch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
            }}
            onTouchCancel={() => { facilitatorTouch.current = null }}
            onTouchEnd={({ changedTouches }) => {
              const start = facilitatorTouch.current
              facilitatorTouch.current = null
              if (!start) return
              const distance = start.x - changedTouches[0].clientX
              if (Math.abs(distance) > Math.max(55, Math.abs(start.y - changedTouches[0].clientY))) {
                setFacilitatorSlide((current) => Math.max(0, Math.min(speakers.length - 1, current + Math.sign(distance))))
              }
            }}
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] lg:static lg:mx-0 lg:max-w-none">
              <div className="relative isolate size-full overflow-hidden rounded-[20px] bg-[#254FE0]">
                {speakers.map(({ name, portrait }, index) => (
                  <div key={name} className="speaker-portrait absolute inset-0"
                    data-side={index < facilitatorSlide ? 'before' : index > facilitatorSlide ? 'after' : 'current'}>
                    <img src={portrait} alt={`Facilitator portrait: ${name}`} fetchPriority="low" decoding="async" className="size-full object-cover object-center" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-0 flex justify-between gap-5 lg:justify-end">
                {[-1, 1].map((direction) => (
                  <Button
                    key={direction}
                    type="button"
                    aria-label={direction < 0 ? 'Previous speaker' : 'Next speaker'}
                    disabled={direction < 0 ? facilitatorSlide === 0 : facilitatorSlide === speakers.length - 1}
                    onClick={() => setFacilitatorSlide(facilitatorSlide + direction)}
                    className="ui-button grid size-12 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-default disabled:opacity-50"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className={direction < 0 ? 'size-[22px] rotate-180' : 'size-[22px]'} fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </Button>
                ))}
              </div>
            </div>
            <div className="min-w-0 lg:self-center">
              <h2 className="section-title">Meet your facilitators</h2>
              <div className="mt-[var(--section-gap)] grid">
                {speakers.map(({ name, role }, index) => (
                  <div key={name} aria-hidden={index !== facilitatorSlide} className="speaker-copy col-start-1 row-start-1">
                    <p className="section-copy whitespace-pre-line">{speakerSummaries[index]}</p>
                    <p className="mt-8 card-title lg:mt-10">{name}</p>
                    <p className="mt-1 card-copy text-[#FAF9F6]/75">{role} · Clientcraft Studio</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{speakers[facilitatorSlide].name}, slide {facilitatorSlide + 1} of {speakers.length}</p>
        </div>
      </section>
  )
}
