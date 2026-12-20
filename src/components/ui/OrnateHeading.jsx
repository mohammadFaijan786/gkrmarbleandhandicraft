import { cn } from '@/lib/cn'

/** Centered serif title flanked by two gold rules, as in the design. Rules draw in via GSAP (data-line). */
export default function OrnateHeading({ title, description, as: Tag = 'h2', className, id }) {
  return (
    <div className={cn('mx-auto max-w-3xl text-center', className)} data-ornate>
      <div className="flex items-center justify-center gap-5">
        <span data-line="left" className="h-px w-12 origin-right bg-gold-600 sm:w-24" aria-hidden="true" />
        <Tag id={id} data-ornate-title className="text-display-md">
          {title}
        </Tag>
        <span data-line="right" className="h-px w-12 origin-left bg-gold-600 sm:w-24" aria-hidden="true" />
      </div>
      {description && (
        <p data-ornate-desc className="mx-auto mt-4 max-w-xl text-[0.95rem] text-espresso-600">
          {description}
        </p>
      )}
    </div>
  )
}
