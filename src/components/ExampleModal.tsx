import type { RefObject } from 'react'
import Modal from './ui/Modal'
import Button from './ui/Button'
import { lessons } from './WhatYoullLearn'
import { takeaways } from './Takeaways'

interface ExampleModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  lessonIndex: number | null
  exampleIndex: number
}
export default function ExampleModal({ dialogRef, lessonIndex, exampleIndex }: ExampleModalProps) {
  return (
      <Modal ref={dialogRef} aria-labelledby="example-title" className="m-auto max-w-[min(90vw,34rem)] rounded-[20px] bg-[#FAF9F6] p-7 text-[#172236] backdrop:bg-black/70 sm:p-10">
        <h3 id="example-title" className="text-3xl font-bold tracking-tight">{lessonIndex === null ? takeaways[exampleIndex].title : lessons[lessonIndex][0]}</h3>
        <p className="mt-4 leading-relaxed">{lessonIndex === null ? takeaways[exampleIndex].description : lessons[lessonIndex][1]}</p>
        {lessonIndex === null && <p className="mt-5 rounded-[20px] bg-[#EDF1F7] p-4 card-copy">{takeaways[exampleIndex].example}</p>}
        <form method="dialog" className="mt-6"><Button className="ui-button cursor-pointer px-5 py-2.5">Close</Button></form>
      </Modal>
  )
}
