import { forwardRef, type ComponentPropsWithoutRef } from 'react'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  className?: string
}

// Native button: styling stays with its section to preserve the exact layout.
const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => (
  <button ref={ref} {...props} />
))
Button.displayName = 'Button'
export default Button
