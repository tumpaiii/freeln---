import heroLoop from "../assets/videos/hero-loop.mp4";
import heroPhoto from '../assets/images/hero-video-poster.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Navbar from './Navbar'

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => {
      if (motion.matches) video.current?.pause()
      else void video.current?.play().catch(() => undefined)
    }
    syncPlayback()
    motion.addEventListener('change', syncPlayback)
    return () => motion.removeEventListener('change', syncPlayback)
  }, [])
  function togglePlayback() {
    const player = video.current
    if (!player) return
    if (player.paused) void player.play().catch(() => undefined)
    else player.pause()
  }
  return (
      <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[max(620px,100svh)] flex-col justify-between overflow-clip bg-black text-white [--hero-inset:clamp(1.25rem,calc(14vw-10.35rem),6.25rem)] max-sm:min-h-[max(640px,100svh)]">
        <video ref={video} autoPlay muted loop playsInline poster={heroPhoto} aria-hidden="true"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)}
          className="absolute inset-0 -z-20 size-full object-cover object-center max-sm:object-[57%_50%]">
          <source src={heroLoop} type="video/mp4" />
        </video>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#17223699,#17223625_65%,#17223666),linear-gradient(0deg,#000b,#0004_45%,#0007)]"></div>

        <header className="relative z-20 flex items-start justify-between gap-3 px-[var(--hero-inset)] pt-[clamp(1.25rem,2.75svh,1.55rem)]">
          <Navbar playing={playing} togglePlayback={togglePlayback} />
        </header>

        <div className="hero-heading-motion @container pointer-events-none absolute inset-x-0 flex items-end justify-between gap-6 px-[var(--hero-inset)]">
          <div className="pointer-events-auto max-w-[52rem]">
            <h1 id="hero-title" className="hero-title font-semibold">
              <span className="hero-line block overflow-clip"><span className="block">Find and pitch your</span></span>{' '}
              <span className="hero-line block overflow-clip"><span className="block">next freelance client.</span></span>
            </h1>
          </div>
        </div>

        <div className="hero-wordmark @container px-[var(--hero-inset)] pb-[7svh]">
          <p aria-hidden="true" className="flex justify-between text-[min(12.1vw,17rem)] max-sm:text-[14.5cqw] font-bold leading-[.86] tracking-[-.04em] text-[#ededed]">
            <span className="hero-name-mask"><span>Client</span></span><span className="hero-name-mask"><span>Craft</span></span>
          </p>
        </div>

      </section>
  )
}
