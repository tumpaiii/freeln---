import takeawaysPhoto from '../assets/images/theme-takeaways-v2.webp'
import type { CSSProperties } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import { FilePenLine, ContactRound, Send, CalendarCheck } from './ui/Icons'

export const takeaways = [
  {
    icon: FilePenLine, category: 'Positioning',
    title: 'A one-sentence offer',
    description: 'Explain who you help, what you do, and what the client gets.',
    example: 'I help independent cafés turn more website visitors into table bookings.',
  },
  {
    icon: ContactRound, category: 'Prospecting',
    title: 'A shortlist of good-fit clients',
    description: 'Find businesses with a specific reason to need your service.',
    example: 'A neighbourhood café with a booking link that’s hard to find on mobile.',
  },
  {
    icon: Send, category: 'Outreach',
    title: 'A pitch ready to send',
    description: 'Draft a personal opener and give your prospect a clear next step.',
    example: 'Hi Sam, I noticed the booking link is hard to find on mobile. Would you like me to send a quick mockup?',
  },
  {
    icon: CalendarCheck, category: 'Follow-up',
    title: 'A follow-up tracker',
    description: 'Keep outreach dates, replies, and next steps in one place.',
    example: 'Log the date you sent your pitch and set a reminder for the next follow-up.',
  },
]
export default function Takeaways({ showExample }: { showExample: (index: number) => void }) {
  return (
      <section id="takeaways" aria-labelledby="takeaways-title" className="overflow-clip bg-[#EDF1F7] px-5 py-[var(--section-padding)] text-[#172236]">
        <div className="mx-auto max-w-[1140px]">
          <header className="mx-auto mb-[var(--section-gap)] max-w-[680px] text-center">
            <h2 id="takeaways-title" className="section-title">Four tools to land<br />your next client</h2>
            <p className="section-copy mx-auto mt-5 max-w-[40ch]">Leave with four practical tools for finding and pitching your next freelance client.</p>
          </header>
          <div className="takeaway-grid grid gap-4">
            <div className="takeaway-photo relative z-[2] col-span-full aspect-video overflow-hidden rounded-[20px] bg-[#172236] min-[992px]:col-span-1 min-[992px]:col-start-2 min-[992px]:row-start-1 min-[992px]:row-span-2 min-[992px]:aspect-auto">
              <img src={takeawaysPhoto} alt="Freelancer in a cobalt blue shirt planning client outreach at a desk" loading="lazy" decoding="async" className="takeaway-photo-image absolute inset-0 size-full object-cover object-center" />
            </div>
            {takeaways.map((item, index) => (
              <Card key={item.title} data-side={index < 2 ? 'left' : 'right'} className={index < 2 ? 'takeaway-fold min-[992px]:col-start-1 min-[992px]:row-start-(--takeaway-row)' : 'takeaway-fold min-[992px]:col-start-3 min-[992px]:row-start-(--takeaway-row)'} style={{ '--takeaway-row': index % 2 + 1 } as CSSProperties}>
                <Button type="button" onClick={() => showExample(index)}
                  className="takeaway-button group flex h-full min-h-[240px] w-full cursor-pointer flex-col justify-between gap-[70px] rounded-[20px] bg-[#FAF9F6] p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254FE0]">
                  <span aria-hidden="true" className="flex w-full items-center justify-between gap-4 text-[#254FE0]">
                    <item.icon strokeWidth={1.7} className="size-[42px]" />
                  </span>
                  <span className="block">
                    <span className="block card-title">{item.title}</span>
                    <span className="mt-3 block card-copy text-[#172236]/75">{item.description}</span>
                  </span>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
  )
}
