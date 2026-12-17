import faqPhoto from '../assets/images/theme-faq.webp'
import Accordion from './ui/Accordion'

const workshopFaq = [
  ['Who is this workshop for?', 'Independent designers, writers, developers, and anyone who wants a practical way to find clients for a freelance service.'],
  ['Do I need freelance experience?', 'You can start with a service you already offer or an idea you want to test. You can use either one for every exercise.'],
  ['What should I bring?', 'Bring a laptop or notebook and one service you want to sell. If you already have a prospect in mind, bring their website or profile.'],
  ['What will I work on during the workshop?', 'You’ll define your offer, shortlist suitable prospects, write a personal pitch, and plan when to follow up. You’ll also practice how to run a discovery call.'],
  ['What will I leave with?', 'You’ll have a one-sentence offer, a shortlist of prospects, a pitch you can send, and a follow-up tracker you can reuse.'],
  ['Can I use the exercises for a service I already sell?', 'Yes. Use your current offer and a real prospect so you can apply the work as soon as the workshop ends.'],
]
export default function FAQ() {
  return (
      <section id="faq" aria-labelledby="faq-title" className="bg-[#FAF9F6] px-5 py-[var(--section-padding)] text-[#172236] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[var(--section-gap)] lg:grid lg:grid-cols-[minmax(0,.45fr)_minmax(0,.55fr)]">
          <div className="max-w-[35.25rem] lg:max-w-none lg:sticky lg:top-5 lg:flex-1">
            <h2 id="faq-title" className="section-title">Questions about the workshop?</h2>
            <img src={faqPhoto} alt="Freelancer reviewing workshop notes" loading="lazy" decoding="async" className="mt-[var(--section-gap)] aspect-video w-full rounded-[20px] object-cover" />
          </div>
          <div className="flex w-full max-w-[46rem] flex-col gap-4 lg:max-w-none lg:flex-1">
            <Accordion items={workshopFaq} />
          </div>
        </div>
      </section>
  )
}
