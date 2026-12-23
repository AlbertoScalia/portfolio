// @ts-check
/** @param {{ className?: string; marks?: boolean }} props */
export default function Guides({ className = '', marks = false }) {
  return (
    <span
      aria-hidden="true"
      className={['guides', marks && 'guides-marks', className].filter(Boolean).join(' ')}
    />
  )
}
