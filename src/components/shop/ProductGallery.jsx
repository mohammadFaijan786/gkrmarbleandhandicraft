import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import SmartImage from '@/components/ui/SmartImage'

/** Main image with cursor-follow zoom on hover, crossfade between images, and a thumbnail strip. Key it by product slug. */
export default function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0)
  const [origin, setOrigin] = useState('50% 50%')
  const go = (n) => setIndex((n + images.length) % images.length)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div>
      <div
        onMouseMove={onMove}
        className="group relative aspect-4/5 max-h-[80svh] w-full cursor-zoom-in overflow-hidden border border-gold/40 bg-ivory-300"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={index}
            style={{ transformOrigin: origin }}
            className="absolute inset-0 transition-[scale] duration-300 ease-out group-hover:scale-150"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SmartImage
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : undefined}
              src={images[index]}
              alt={`${name}, image ${index + 1} of ${images.length}`}
              className="size-full object-cover"
            />
          </m.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => go(index - 1)}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/40 transition-colors hover:border-gold hover:bg-gold"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <ul className="grid flex-1 grid-cols-5 gap-2">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  'block w-full overflow-hidden border-2 transition-[border-color,opacity,transform] duration-300 ease-luxe hover:-translate-y-0.5',
                  i === index ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100',
                )}
              >
                <SmartImage src={src} alt="" className="aspect-4/5 w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => go(index + 1)}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/40 transition-colors hover:border-gold hover:bg-gold"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
