import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface CommonProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' }
type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' }

type Props = ButtonAsButton | ButtonAsAnchor

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: Props) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim()

  if (rest.as === 'a') {
    const { as: _as, ...anchorProps } = rest as ButtonAsAnchor
    return (
      <a className={cls} {...anchorProps}>
        <span className="btn__label">{children}</span>
      </a>
    )
  }

  const { as: _as, ...buttonProps } = rest as ButtonAsButton
  return (
    <button className={cls} {...buttonProps}>
      <span className="btn__label">{children}</span>
    </button>
  )
}
