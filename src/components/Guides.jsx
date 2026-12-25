// @ts-check
/** @param {{ className?: string; marks?: boolean }} props */
export default function Guides({ className = '', marks = false }) {
  const classes = marks ? 'guides guides-marks' : 'guides'
  return <span aria-hidden="true" className={className ? classes + ' ' + className : classes} />
}
