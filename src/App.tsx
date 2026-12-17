import { useRef, useState } from 'react'
import ScrollController from './components/ScrollController'
import Hero from './components/Hero'
import WhatYoullLearn from './components/WhatYoullLearn'
import WhoShouldAttend from './components/WhoShouldAttend'
import WorkshopAgenda from './components/WorkshopAgenda'
import Takeaways from './components/Takeaways'
import Facilitators from './components/Facilitators'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import ExampleModal from './components/ExampleModal'
import Footer from './components/Footer'

export default function App() {
  const exampleDialog = useRef<HTMLDialogElement>(null)
  const [lessonIndex, setLessonIndex] = useState<number | null>(null)
  const [exampleIndex, setExampleIndex] = useState(0)

  function showExample(index: number) {
    setLessonIndex(null)
    setExampleIndex(index)
    exampleDialog.current?.showModal()
  }

  function showLesson(index: number) {
    setLessonIndex(index)
    exampleDialog.current?.showModal()
  }

  return (
    <>
      <ScrollController />
      <main className="bg-[#FAF9F6] font-sans text-[#172236]">
        <div id="home-top" className="hero-lessons relative">
          <Hero />
          <div className="hero-scroll-runway" aria-hidden="true" />
          <WhatYoullLearn showLesson={showLesson} />
        </div>
        <WhoShouldAttend />
        <WorkshopAgenda showLesson={showLesson} />
        <Takeaways showExample={showExample} />
        <Facilitators />
        <Testimonials />
        <Pricing />
        <div className="faq-footer-stack">
          <FAQ />
          <ExampleModal dialogRef={exampleDialog} lessonIndex={lessonIndex} exampleIndex={exampleIndex} />
          <Footer />
        </div>
      </main>
    </>
  )
}
