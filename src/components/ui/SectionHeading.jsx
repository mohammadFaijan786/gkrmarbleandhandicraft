import { cn } from '@/lib/cn'

/**
 * Title + optional intro. `tone` must match the surface it sits on.
 * `reveal` opts the block into useScrollReveal via data-reveal.
 */
export default function SectionHeading({
  title,
  description,
  eyebrow,
  as: Tag = 'h2',
  align = 'left',
  tone = 'dark',
  reveal = false,
  className,
}) {
  const centered = align === 'center'
  const onLight = tone === 'light'

  return (
    <div
      className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}
      {...(reveal && { 'data-reveal': '' })}
    >
      {eyebrow && (
        <p className={cn('mb-3 font-display text-xl italic', onLight ? 'text-gold-700' : 'text-gold')}>{eyebrow}</p>
      )}
      <Tag className="text-display-md">{title}</Tag>
      {description && (
        <p className={cn('mt-5 text-lead', onLight ? 'text-espresso-600' : 'text-stone-300', centered && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  )
}
