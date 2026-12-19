export default function Guides({ className = '', marks = false }) {
  return (
    <div
      aria-hidden="true"
      className={['guides', marks && 'guides-marks', className].filter(Boolean).join(' ')}
    >
      <i />
      <i />
      <i />
      <i />
    </div>
  )
}
