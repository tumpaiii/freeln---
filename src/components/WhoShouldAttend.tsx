import attendNewPhoto from '../assets/images/theme-attend-new.webp'
import attendCreativesPhoto from '../assets/images/theme-attend-creatives.webp'
import attendEstablishedPhoto from '../assets/images/theme-attend-established.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

const attendeeGroups = [
  { title: 'New freelancers', description: 'Turn your skills into an offer.\nFind your first clients.', image: attendNewPhoto },
  { title: 'Independent creatives', description: 'Find the right prospects\nfor your creative services.', image: attendCreativesPhoto },
  { title: 'Established freelancers', description: 'Build a repeatable routine.\nKeep your client pipeline active.', image: attendEstablishedPhoto },
]
export default function WhoShouldAttend() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = section.current
    const panel = root?.querySelector<HTMLElement>('.attendee-panel')
    if (!root || !panel) return

    const rows = Array.from(panel.querySelectorAll<HTMLElement>('.attendee-row'))
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const progress = (top: number, distance: number, height: number) => Math.max(0, Math.min(1, (height - top) / distance))
    let frame = 0

    function update() {
      frame = 0
      if (!root || !panel) return

      const height = window.innerHeight
      const panelTop = root.getBoundingClientRect().top + panel.offsetTop
      const panelProgress = motion.matches ? progress(panelTop, height, height) : 1
      const rowProgress = rows.map((row) => motion.matches ? progress(panelTop + row.offsetTop, height * 0.6, height) : 1)

      panel.style.setProperty('--attendee-entry', String(panelProgress))
      rows.forEach((row, index) => row.style.setProperty('--attendee-row-entry', String(rowProgress[index])))
    }

    function schedule() {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <section ref={section} id="who-should-attend" aria-labelledby="attendee-title" className="relative scroll-mt-[38svh] overflow-x-clip bg-[#EDF1F7] motion-reduce:scroll-mt-6">
      <div className="attendee-panel relative min-h-svh w-full bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1440px] px-5 py-[var(--section-padding)] sm:px-12 lg:px-[clamp(3rem,6vw,7rem)]">
          <header className="mb-[var(--section-gap)] max-w-[46rem]">
            <h2 id="attendee-title" className="section-title attendee-heading">Who should attend</h2>
            <p className="section-copy attendee-heading mt-5">For freelancers ready to find and pitch their next client.</p>
          </header>
          <ol className="grid gap-5 lg:gap-6">
            {attendeeGroups.map(({ title, description, image }) => (
              <li key={title} className="attendee-row grid gap-3 pt-3 lg:grid-cols-3 lg:gap-8 lg:pt-4">
                <div className="attendee-name flex flex-col justify-start gap-2">
                  <h3 className="card-title">{title}</h3>
                </div>
                <figure className="attendee-thumb relative aspect-[16/9] rounded-[20px] overflow-hidden bg-[#EDF1F7]">
                  <img src={image} alt={`Freelancer profile: ${title}`} loading="lazy" decoding="async" className="attendee-image size-full object-cover" />
                </figure>
                <p className="attendee-description max-w-[32ch] self-start card-copy whitespace-pre-line text-[#172236]/80">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
