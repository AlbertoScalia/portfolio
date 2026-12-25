// @ts-check
/** @param {{ children: import('react').ReactNode; className?: string }} props */
export default function RollText({ children, className = '' }) {
  const classes = className ? 'roll-text ' + className : 'roll-text'
  return <span className={classes}>{children}</span>
}
