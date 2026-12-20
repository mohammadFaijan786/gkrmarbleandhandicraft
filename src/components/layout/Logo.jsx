import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { cn } from '@/lib/cn'

/** Small temple-arch mark, drawn inline so it inherits colour and needs no asset. */
function Mark({ className }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M20 3c1.6 2 1.6 3.6 0 5.4-1.6-1.8-1.6-3.4 0-5.4Z" fill="currentColor" stroke="none" />
      <path
        d="M8 34V19c0-6 5-9 12-9s12 3 12 9v15M4 34h32M12 34V21c0-4 3.4-6.4 8-6.4s8 2.4 8 6.4v13M20 15v19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** `tone="light"` = on cream surfaces (default). `tone="dark"` = on the bark footer / dark overlays. */
export default function Logo({ onClick, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${site.name}, home`}
      className="group inline-flex items-center gap-3 leading-none"
    >
      <Mark
        className={cn(
          'size-10 shrink-0 transition-transform duration-500 ease-luxe group-hover:-translate-y-0.5',
          dark ? 'text-gold-300' : 'text-gold-600',
        )}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            'font-display text-[1.75rem] font-semibold tracking-[0.14em]',
            dark ? 'text-cream' : 'text-espresso',
          )}
        >
          {site.shortName}
        </span>
        <span
          className={cn('mt-1.5 text-[0.65rem] uppercase tracking-[0.2em]', dark ? 'text-gold-300' : 'text-gold-700')}
        >
          {site.descriptor}
        </span>
      </span>
    </Link>
  )
}
