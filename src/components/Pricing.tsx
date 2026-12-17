import pricingPhoto from '../assets/images/theme-pricing.webp'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import Modal from './ui/Modal'
import { takeaways } from './Takeaways'

const workshopPasses = [
  { name: 'Solo pass', seats: 1, description: 'For a freelancer building their own client pipeline.' },
  { name: 'Duo pass', seats: 2, description: 'Work alongside a freelance partner or collaborator.' },
  { name: 'Small team pass', seats: 3, description: 'Practice outreach together as a small studio.' },
  { name: 'Studio pass', seats: 4, description: 'Bring your team and build a shared outreach routine.' },
]
export default function Pricing() {
  const [showIncludes, setShowIncludes] = useState(false)
  const [selectedPass, setSelectedPass] = useState(workshopPasses[0])
  const registration = useRef<HTMLDialogElement>(null)
  const inclusions = takeaways.map(({ title }) => title)

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-8 bg-[#FAF9F6] px-5 py-[var(--section-padding)] text-[#172236] sm:px-10">
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-col justify-between gap-7 lg:flex-row lg:items-start">
          <div className="max-w-[600px]">
            <h2 id="pricing-title" className="section-title">Choose your workshop pass</h2>
          </div>
          <div className="w-full max-w-[390px] lg:pt-4">
            <p className="section-copy">Come on your own or bring your team. Every pass includes the same practical client acquisition exercises.</p>
            <div role="group" aria-label="Pricing view" className="mt-5 inline-flex flex-wrap gap-1 rounded-lg bg-[#EDF1F7] p-1">
              {['Workshop passes', 'What’s included'].map((label, index) => {
                const isActive = showIncludes === Boolean(index)
                return (
                  <Button key={label} type="button" aria-pressed={isActive} onClick={() => setShowIncludes(Boolean(index))}
                    className={`ui-toggle px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#254FE0] sm:px-5 ${isActive ? 'bg-[#254FE0] text-white' : 'cursor-pointer text-[#172236]/80'}`}>
                    {label}
                  </Button>
                )
              })}
            </div>
          </div>
        </header>
        <div className="pricing-scroll-track mt-[var(--section-gap)]" data-passes={!showIncludes}>
        <div className="pricing-scroll-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {showIncludes ? takeaways.map(({ title, description }) => (
            <Card key={title} className="pricing-card rounded-[20px] bg-white p-3">
              <div className="pricing-card-header rounded-[20px] bg-[#EDF1F7] p-5">
                <h3 className="card-title">{title}</h3>
              </div>
              <p className="card-copy px-5 py-6 text-[#172236]/80">{description}</p>
            </Card>
          )) : workshopPasses.map((pass, index) => (
            <Card key={pass.name} style={{ "--pricing-index": index } as CSSProperties} className="pricing-card flex flex-col rounded-[20px] bg-white p-3">
              <div className={`pricing-card-header relative isolate overflow-hidden rounded-[20px] p-5 ${index === 1 ? 'bg-[#254FE0] text-white' : 'bg-[#EDF1F7]'}`}>
                {index === 1 && <img src={pricingPhoto} alt="Freelancers collaborating during a workshop" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-30 mix-blend-luminosity" />}
                <h3 className="card-title">{pass.name}</h3>
                <p className="mt-8 text-3xl font-semibold leading-tight tracking-tight">Price pending</p>
                <p className="mt-1 text-sm opacity-80">{pass.seats} {pass.seats === 1 ? 'participant' : 'participants'}</p>
              </div>
              <div className="flex flex-1 flex-col px-5 pt-5 pb-3">
                <p className="card-copy text-[#172236]/80">{pass.description}</p>
                <div className="mt-5 flex-1 pt-5">
                  <p className="mb-2 text-base font-semibold">What’s included</p>
                  <ul className="grid gap-2 text-base text-[#172236]/80">
                    {inclusions.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="font-semibold text-[#254FE0]">✓</span>{item}</li>)}
                  </ul>
                </div>
                <Button type="button" onClick={() => { setSelectedPass(pass); registration.current?.showModal() }}
                  className="ui-button mt-6 cursor-pointer px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254FE0]">
                  Registration details
                </Button>
              </div>
            </Card>
          ))}
        </div>
        </div>
      </div>
      <Modal ref={registration} aria-labelledby="registration-title" className="m-auto w-[min(90vw,32rem)] rounded-[20px] bg-[#FAF9F6] p-7 text-[#172236] backdrop:bg-black/60 sm:p-10">
        <h3 id="registration-title" className="text-3xl font-semibold tracking-tight">{selectedPass.name}</h3>
        <p className="mt-4 leading-relaxed">Registration is currently closed. The workshop date, format and ticket price will be published here once they’re confirmed.</p>
        <form method="dialog" className="mt-6"><Button className="ui-button cursor-pointer px-5 py-2.5">Close</Button></form>
      </Modal>
    </section>
  )
}
