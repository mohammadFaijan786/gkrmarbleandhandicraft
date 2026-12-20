import { cn } from '@/lib/cn'

/** Small tracked label with a gold rule. `align="center"` draws a rule on both sides. Use tone="dark" on espresso surfaces. */
export default function Eyebrow({ children, align = 'left', tone = 'light', className }) {
  const line = <span aria-hidden="true" className="h-px w-10 bg-gold" />
  return (
    <p
      className={cn(
        'flex items-center gap-4 text-sm font-semibold tracking-[0.22em] uppercase',
        tone === 'light' ? 'text-gold-700' : 'text-gold',
        align === 'center' && 'justify-center',
        className,
      )}
    >
      {align === 'center' && line}
      {children}
      {line}
    </p>
  )
}
