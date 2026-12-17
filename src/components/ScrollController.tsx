import { useEffect } from 'react'

function usePageScroll() {
  useEffect(() => {
    // Resolve direct section links after React has mounted the page.
    const sectionId = window.location.hash.slice(1)
    if (sectionId && window.scrollY === 0) {
      document.getElementById(sectionId === 'home' ? 'home-top' : sectionId)?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    const smooth = window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let start = 0
    let target = 0
    let startedAt = 0

    function cancel() {
      cancelAnimationFrame(frame)
      frame = 0
    }

    function move(time: number) {
      const progress = Math.min(1, Math.max(0, (time - startedAt) / 320))
      const distance = (target - start) * (1 - (1 - progress) ** 3)
      window.scrollTo({ top: start + distance, behavior: 'instant' })
      frame = progress < 1 ? requestAnimationFrame(move) : 0
    }

    function scroll(event: WheelEvent) {
      // Only ease discrete wheel ticks. Let touchpads, zoom and dialogs scroll natively.
      const isTick = event.deltaMode === WheelEvent.DOM_DELTA_LINE ||
        (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && Number.isInteger(event.deltaY) && Math.abs(event.deltaY) >= 80)
      if (!smooth.matches || !isTick || !event.cancelable || event.defaultPrevented || event.deltaX ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        (event.target instanceof Element && event.target.closest('dialog, .hero-dropdown, input, textarea, select, [contenteditable]'))) {
        cancel()
        return
      }
      const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 32 : event.deltaY
      start = window.scrollY
      const continuing = frame && Math.sign(target - start) === Math.sign(delta)
      const maxTop = document.documentElement.scrollHeight - window.innerHeight
      target = Math.max(0, Math.min(maxTop, (continuing ? target : start) + delta))
      cancel()
      if (target === start) return
      event.preventDefault()
      startedAt = performance.now()
      frame = requestAnimationFrame(move)
    }

    const interrupts = ['pointerdown', 'touchstart', 'keydown', 'hashchange', 'resize', 'pagehide']
    window.addEventListener('wheel', scroll, { passive: false })
    interrupts.forEach((type) => window.addEventListener(type, cancel, { passive: true }))
    smooth.addEventListener('change', cancel)
    return () => {
      cancel()
      window.removeEventListener('wheel', scroll)
      interrupts.forEach((type) => window.removeEventListener(type, cancel))
      smooth.removeEventListener('change', cancel)
    }
  }, [])
}

export default function ScrollController() {
  usePageScroll()
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const hero = document.querySelector<HTMLElement>('#home')
    const takeawaysSection = document.querySelector<HTMLElement>('#takeaways')
    const faq = document.querySelector<HTMLElement>('#faq')
    const priceTrack = document.querySelector<HTMLElement>('.pricing-scroll-track')
    const grid = document.querySelector<HTMLElement>('.pricing-scroll-grid')
    if (!hero || !takeawaysSection || !faq || !priceTrack || !grid) return
    let frame = 0
    const clamp = (n: number) => Math.max(0, Math.min(1, n))
    const update = () => {
      frame = 0
      const h = window.innerHeight
      const y = window.scrollY
      const heroOffset = Math.max(0, hero.offsetHeight - h)
      const heroProgress = clamp((y - heroOffset * .35) / 155)
      const takeawayProgress = clamp((h - takeawaysSection.getBoundingClientRect().top) / (h * .78))
      const pricingPinTop = Math.min(24, h - grid.offsetHeight - 24)
      const pricingProgress = clamp((pricingPinTop + h * .12 - priceTrack.getBoundingClientRect().top) / (h * .72))
      hero.style.setProperty('--hero-name-progress', String(media.matches ? heroProgress : 1))
      takeawaysSection.style.setProperty('--takeaways-progress', String(media.matches ? takeawayProgress : 1))
      priceTrack.style.setProperty('--pricing-progress', String(media.matches ? pricingProgress : 1))
      priceTrack.style.setProperty('--pricing-pin-top', pricingPinTop + 'px')
      faq.style.setProperty('--faq-pin-top', Math.min(0, h - faq.offsetHeight) + 'px')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    ;[hero, takeawaysSection, faq, priceTrack, grid].forEach(el => observer.observe(el))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    media.addEventListener('change', schedule)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', schedule)
    }
  }, [])
  return null
}
