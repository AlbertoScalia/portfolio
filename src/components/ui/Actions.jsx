import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import RollText from '../RollText'
import Magnetic from '../Magnetic'
import { cn } from '../../utils/cn'
export function Action({
  to = undefined,
  children,
  primary = false,
  icon: Icon = ArrowUpRight,
  className = '',
  ...props
}) {
  const Element = to ? Link : props.href ? 'a' : 'button'
  return (
    <Element
      {...(to ? { to } : {})}
      className={cn('site-action', primary ? 'primary-action' : 'studio-link', className)}
      {...props}
    >
      <RollText>{children}</RollText>
      {props.target === '_blank' && <span className="sr-only"> (opens in a new tab)</span>}
      <Magnetic>
        <span className="action-icon">
          <Icon size={20} weight="bold" aria-hidden />
        </span>
      </Magnetic>
    </Element>
  )
}
export function Index({ number, name, detail }) {
  return (
    <div className="studio-index type-meta">
      <span>{number}</span>
      <span>{name}</span>
      <span>{detail}</span>
    </div>
  )
}
export function Heading({ label, children, title }) {
  return (
    <header className="page-header">
      <div>
        <p className="type-meta section-index">{label}</p>
        <h1 className="studio-page-title">
          {title}
          <span aria-hidden className="hero-period">
            .
          </span>
        </h1>
      </div>
      <div className="reading-copy">{children}</div>
    </header>
  )
}
