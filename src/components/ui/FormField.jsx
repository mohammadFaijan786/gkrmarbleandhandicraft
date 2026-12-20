import { cn } from '@/lib/cn'

/** Underlined field for LIGHT (cream) surfaces. `as` = input | textarea | select. Errors are linked via aria-describedby. */
export default function FormField({
  id,
  label,
  error,
  required,
  prefix,
  as: Tag = 'input',
  className,
  children,
  ...props
}) {
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm text-espresso-700">
        {label}
        {required && (
          <span aria-hidden="true" className="text-gold-700">
            {' '}
            *
          </span>
        )}
      </label>
      <div
        className={cn(
          'mt-1 flex items-center border-b transition-colors duration-300 focus-within:border-gold',
          error ? 'border-error-700' : 'border-stone-600',
        )}
      >
        {prefix && <span className="pr-3 text-espresso-700">{prefix}</span>}
        <Tag
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-required={required || undefined}
          className="w-full bg-transparent py-3 text-espresso placeholder:text-espresso-600 focus:outline-none [&>option]:bg-cream [&>option]:text-espresso"
          {...props}
        >
          {children}
        </Tag>
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-error-700">
          {error}
        </p>
      )}
    </div>
  )
}
