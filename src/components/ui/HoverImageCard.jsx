import { cn } from '@/lib/cn'
import SmartImage from './SmartImage'

/**
 * Image frame with the hover reveal:
 *  - a thick frame + dark tint sit over the image at rest
 *  - on hover (or keyboard focus inside) the second image fades in, the tint clears and the frame shrinks to nothing
 * It sets its own `group`, so no wrapper is needed.
 * tone="dark" (default): near-black frame for espresso pages.
 * tone="light": softer tint and a frame in the page colour, for ivory pages. Override with `frame="border-..."`.
 * Touch devices have no hover, so they see the rest state (still a complete, readable image).
 */
export default function HoverImageCard({ image, hoverImage, alt, tone = 'dark', frame, className, children }) {
  const light = tone === 'light'
  const hasSwap = Boolean(hoverImage)
  // Default to `relative`, but never fight a position the caller chose (Tailwind would let `relative` beat `absolute`).
  const positioned = /\b(absolute|fixed|sticky|relative)\b/.test(className ?? '')
  const layer = 'absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700 ease-luxe'

  return (
    <div
      className={cn(
        'group overflow-hidden',
        !positioned && 'relative',
        light ? 'bg-ivory-300' : 'bg-espresso-900',
        className,
      )}
    >
      <SmartImage
        key={image}
        src={image}
        alt={alt}
        className={cn(
          layer,
          'scale-100 group-hover:scale-105 group-focus-within:scale-105',
          hasSwap && 'group-hover:opacity-0 group-focus-within:opacity-0',
        )}
      />
      {hasSwap && (
        <SmartImage
          key={hoverImage}
          src={hoverImage}
          alt=""
          className={cn(
            layer,
            'scale-105 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100',
          )}
        />
      )}

      {/* tint that clears */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-700 ease-luxe group-hover:opacity-0 group-focus-within:opacity-0',
          light ? 'bg-espresso-950/30' : 'bg-espresso-950/50',
        )}
      />
      {/* frame that clears */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 rounded-[inherit] border-[0.75rem] transition-[border-width] duration-700 ease-luxe group-hover:border-0 group-focus-within:border-0',
          frame ?? (light ? 'border-ivory-100' : 'border-espresso-950'),
        )}
      />

      {children}
    </div>
  )
}
