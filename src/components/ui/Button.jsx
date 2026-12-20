import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xs font-medium tracking-wide whitespace-nowrap ' +
  'transition-colors duration-300 ease-luxe disabled:pointer-events-none disabled:opacity-50'

const variants = {
  // For dark (espresso) surfaces
  primary: 'bg-gold text-espresso-950 hover:bg-gold-300',
  outline: 'border border-gold text-ivory hover:bg-gold hover:text-espresso-950',
  // For light (ivory) surfaces
  'solid-dark': 'bg-espresso text-ivory hover:bg-espresso-700 focus-visible:outline-espresso',
  'outline-dark':
    'border border-espresso text-espresso hover:bg-espresso hover:text-ivory focus-visible:outline-espresso',
  // Inline text action
  link: 'text-gold underline decoration-gold/40 underline-offset-8 hover:decoration-gold px-0!',
}

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-[0.95rem]',
  lg: 'px-9 py-4 text-base',
}

/**
 * <Button to="/contact">      internal route (react-router Link)
 * <Button href="https://…">   external link (opens in new tab, safe rel)
 * <Button onClick={…}>        real <button>
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className)
  const content = (
    <>
      {children}
      {Icon && <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:\/\//.test(href)
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
