import { forwardRef, type ComponentPropsWithoutRef } from 'react'

interface ModalProps extends ComponentPropsWithoutRef<'dialog'> {
  className?: string
}

const Modal = forwardRef<HTMLDialogElement, ModalProps>((props, ref) => (
  <dialog ref={ref} {...props} />
))
Modal.displayName = 'Modal'
export default Modal
