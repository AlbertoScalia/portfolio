// @ts-check
import { Children } from 'react'

/** @param {{ children: import('react').ReactNode; className?: string }} props */
export default function RollText({ children, className = '' }) {
  // Never clone elements with IDs or interactive descendants into the decorative layer.
  const textOnly = Children.toArray(children).every(
    (part) => typeof part === 'string' || typeof part === 'number',
  )
  return (
    <span className={['roll-text', textOnly && 'can-roll', className].filter(Boolean).join(' ')}>
      <span className="roll-text-primary">{children}</span>
      {textOnly && (
        <span className="roll-text-copy" aria-hidden="true">
          {children}
        </span>
      )}
    </span>
  )
}
