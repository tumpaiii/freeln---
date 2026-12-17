import { forwardRef, type ComponentPropsWithoutRef } from 'react'

interface CardProps extends ComponentPropsWithoutRef<'article'> {
  className?: string
}

const Card = forwardRef<HTMLElement, CardProps>((props, ref) => (
  <article ref={ref} {...props} />
))
Card.displayName = 'Card'
export default Card
