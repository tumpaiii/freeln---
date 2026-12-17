import type { ComponentPropsWithoutRef } from 'react'

interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  className?: string
}

// Reusable optional primitive; no decorative badges are added to the page.
export default function Badge({ className = '', ...props }: BadgeProps) {
  return <span className={`inline-flex items-center rounded-lg bg-[#EDF1F7] px-3 py-1 text-sm font-medium text-[#172236] ${className}`} {...props} />
}
