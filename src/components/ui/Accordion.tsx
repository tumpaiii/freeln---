import { useState } from 'react'
import Button from './Button'

interface AccordionProps { items: readonly (readonly string[])[] }
export default function Accordion({ items }: AccordionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  return (
    <>
            {items.map(([question, answer], index) => {
              const isOpen = openFaq === index

              return (
                <div key={question} className="rounded-[20px] overflow-hidden bg-[#EDF1F7]">
                  <h3>
                    <Button
                      id={`faq-question-${index}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="faq-button group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg p-4 text-left card-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254FE0] sm:gap-6 sm:p-6"
                    >
                      {question}
                      <span aria-hidden="true" className="relative grid size-6 shrink-0 place-items-center rounded-lg bg-[#254FE0] text-white group-hover:bg-white group-hover:text-[#254FE0] sm:size-7 lg:size-8">
                        <span className="absolute h-0.5 w-3.5 bg-current" />
                        <span className={`absolute h-0.5 w-3.5 bg-current transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-0' : 'rotate-90'}`} />
                      </span>
                    </Button>
                  </h3>
                  <div
                    id={`faq-answer-${index}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-[38rem] px-4 py-4 card-copy text-[#172236]/80 sm:px-6 sm:py-6">{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
    </>
  )
}
