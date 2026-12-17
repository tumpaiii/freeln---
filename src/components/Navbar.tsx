import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './ui/Button'
import { ChevronDown } from './ui/Icons'

const navigationLinks = [
  ['#home-top', 'Home'],
  ['#what-youll-learn', 'What you’ll learn'],
  ['#who-should-attend', 'Who should attend'],
  ['#agenda', 'Workshop agenda'],
  ['#takeaways', 'Takeaways'],
  ['#facilitator', 'Facilitators'],
  ['#testimonials', 'Testimonials'],
  ['#pricing', 'Pricing'],
  ['#faq', 'FAQ'],
  ['#footer', 'Workshop links'],
]
export default function Navbar({ playing, togglePlayback }: { playing: boolean; togglePlayback: () => void }) {
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false)
    }
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    const closeOnScroll = () => { if (window.scrollY > window.innerHeight / 2) setOpen(false) }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeEscape)
    window.addEventListener('scroll', closeOnScroll, { passive: true })
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeEscape)
      window.removeEventListener('scroll', closeOnScroll)
    }
  }, [open])
  return (
    <nav ref={nav} aria-label="Main navigation" className="relative w-full max-w-[276px]">
      <div className="flex h-12 items-center justify-between gap-3 rounded-lg bg-[#254FE0] pl-4 text-white sm:pl-5">
        <a href="#home-top" onClick={() => setOpen(false)} className="text-lg font-bold tracking-tight sm:text-xl">Clientcraft</a>
        <Button ref={trigger} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="hero-nav-links" onClick={() => setOpen(!open)} className="ui-button inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <span>{open ? 'Close' : 'Menu'}</span>
          <ChevronDown size={18} className={open ? 'rotate-180 transition-transform' : 'transition-transform'} aria-hidden="true" />
        </Button>
      </div>
      <ul id="hero-nav-links" hidden={!open} className="hero-dropdown absolute top-[calc(100%+8px)] left-0 z-30 max-h-[min(28rem,65svh)] w-[min(280px,calc(100vw-40px))] overflow-y-auto rounded-[20px] bg-[#172236]/85 p-2 backdrop-blur-xl">
        {navigationLinks.map(([href, label]) => <li key={href}><a className="block rounded-lg px-4 py-2.5 text-base font-medium hover:bg-white/15 focus-visible:bg-white/15" href={href} onClick={() => setOpen(false)}>{label}</a></li>)}
        <li><Button type="button" onClick={togglePlayback} className="block w-full cursor-pointer rounded-lg px-4 py-2.5 text-left text-base font-medium hover:bg-white/15 focus-visible:bg-white/15">{playing ? 'Pause background video' : 'Play background video'}</Button></li>
      </ul>
    </nav>
  )
}
