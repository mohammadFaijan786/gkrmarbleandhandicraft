import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * <img> that degrades to a placeholder when the file is missing, so layouts stay intact
 * while real photos are still being added to /public/images.
 * Pass `key={src}` from the parent if src can change at runtime.
 */
export default function SmartImage({ src, alt = '', className, loading = 'lazy', ...rest }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn('grid place-items-center bg-linear-to-br from-cream-300 to-cream-200 text-stone', className)}
        {...rest}
      >
        <ImageIcon className="size-10" strokeWidth={1} aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
