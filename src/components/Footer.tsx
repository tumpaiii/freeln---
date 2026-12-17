import footerPhoto from '../assets/images/theme-footer.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './ui/Button'
import Input from './ui/Input'

const footerLinks = [
  { href: '#what-youll-learn', label: 'Lessons', text: 'What you’ll learn', icon: 'M4 5h6a2 2 0 0 1 2 2v13a3 3 0 0 0-3-3H4z M20 5h-6a2 2 0 0 0-2 2v13a3 3 0 0 1 3-3h5z' },
  { href: '#agenda', label: 'Agenda', text: 'Four practical workshop steps', icon: 'M4 7h16v13H4z M4 10h16 M8 4v5 M16 4v5' },
  { href: '#takeaways', label: 'Takeaways', text: 'See what you’ll take home', icon: 'M4 8h16v12H4z M3 4h18v4H3z M9 12h6' },
]
export default function Footer() {
  const [newsletterNotice, setNewsletterNotice] = useState(false)
  useEffect(() => {
    // The wordmark can enter much later than the footer links on a phone.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle('in-view', entry.isIntersecting)
      }
    })
    document.querySelectorAll('#footer, #footer .footer-brand').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return (
    <footer role="contentinfo" id="footer" className="overflow-clip bg-[#172236] py-[var(--section-padding)] text-[#FAF9F6]">
      <nav aria-label="Workshop shortcuts" className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {footerLinks.map(({ href, label, text, icon }) => (
          <a key={href} href={href} className="flex flex-col items-center gap-3 px-5 py-8 text-center transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-[-4px] lg:py-[3.75rem]">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d={icon} /></svg>
            <span className="text-base font-semibold">{label}</span>
            <span className="text-base text-[#FAF9F6]/80">{text}</span>
          </a>
        ))}
      </nav>

      <div className="footer-details mx-auto grid max-w-[1600px] gap-8 px-5 py-[var(--section-gap)] sm:grid-cols-2 sm:px-[4%] xl:grid-cols-[1.15fr_.75fr_.75fr_.75fr_1.35fr] xl:gap-10">
        <div>
          <h2 className="text-base font-semibold">About</h2>
          <p className="mt-3 max-w-[26ch] text-base leading-relaxed text-[#FAF9F6]/80">A hands-on workshop for finding and pitching your next freelance client.</p>
          <h2 className="mt-6 text-base font-semibold">Explore</h2>
          <div className="mt-3 flex items-center gap-[1.375rem]">
            {footerLinks.map(({ href, label, icon }) => (
              <a key={href} href={href} aria-label={label} className="transition-opacity hover:opacity-60">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d={icon} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-base font-semibold">Learn</h2>
          <a href="#what-youll-learn" className="mt-3 inline-block text-base text-[#FAF9F6]/80 hover:text-white hover:underline">Workshop lessons</a>
        </div>
        <div>
          <h2 className="text-base font-semibold">Practice</h2>
          <a href="#agenda" className="mt-3 inline-block text-base text-[#FAF9F6]/80 hover:text-white hover:underline">Workshop agenda</a>
        </div>
        <div>
          <h2 className="text-base font-semibold">Explore</h2>
          <a href="#takeaways" className="mt-3 block text-base text-[#FAF9F6]/80 hover:text-white hover:underline">Take-home examples</a>
          <a href="#pricing" className="mt-3 block text-base text-[#FAF9F6]/80 hover:text-white hover:underline">Workshop pricing</a>
          <a href="#who-should-attend" className="mt-3 block text-base text-[#FAF9F6]/80 hover:text-white hover:underline">Who should attend</a>
        </div>
        <div className="sm:col-span-2 xl:col-span-1">
          <h2 className="text-base font-semibold">Join our community</h2>
          <p className="mt-3 text-base leading-relaxed text-[#FAF9F6]/80">Workshop updates and practical notes on finding freelance clients.</p>
          <form className="mt-3 flex items-center rounded-lg bg-white/5 p-1.5 pl-4" onSubmit={(event) => {
            event.preventDefault()
            setNewsletterNotice(true)
          }}>
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <Input id="footer-email" type="email" placeholder="Email address" required autoComplete="email" className="h-12 min-w-0 flex-1 bg-transparent pr-3 text-sm placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px]" />
            <Button type="submit" className="ui-button h-12 shrink-0 cursor-pointer px-4 sm:px-5">Sign up</Button>
          </form>
          {newsletterNotice && <p role="status" className="mt-3 text-sm">Newsletter sign-ups aren’t open yet.</p>}
        </div>
      </div>

      <div className="footer-brand relative isolate overflow-hidden px-5 pb-8 sm:px-[4%] lg:pb-10">
        <img src={footerPhoto} alt="Freelancers working together in a studio" loading="lazy" decoding="async" className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-20 mix-blend-luminosity" />
        <a href="#home-top" aria-label="Clientcraft home" className="block overflow-clip">
          <svg aria-hidden="true" viewBox="0 0 1000 151" className="block h-auto w-full">
            <defs><linearGradient id="clientcraft-footer-gradient" x2="1" y2="1"><stop stopColor="#7998ff" /><stop offset=".35" stopColor="#b7c7fc" /><stop offset=".7" stopColor="#faf9f6" /><stop offset="1" stopColor="#edf1f7" /></linearGradient></defs>
            <text x="0" y="143" fontFamily="Space Grotesk Variable, sans-serif" fontWeight="700" fontSize="174" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#clientcraft-footer-gradient)">Clientcraft</text>
          </svg>
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 text-sm text-[#FAF9F6]/75 sm:px-[4%]">
        <p>© {new Date().getFullYear()} Clientcraft. All rights reserved.</p>
        <a href="#home-top" className="hover:text-white hover:underline">Back to top</a>
      </div>
    </footer>
  )
}
