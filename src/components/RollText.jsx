// @ts-check
/** @param {{ children: import('react').ReactNode; className?: string }} props */
export default function RollText({ children, className = '' }) {
  return <span className={('roll-text ' + className).trim()}>{children}</span>
}
