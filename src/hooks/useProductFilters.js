import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { defaultFilters, parseFilters, toParams } from '@/lib/products'

/**
 * Filter state lives in the URL (?category=…&sort=…), so filtered views are shareable
 * and the back button behaves. Changing any filter resets to page 1 unless `page` is passed.
 */
export function useProductFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(params), [params])

  const update = useCallback(
    (patch) => {
      setParams(
        (prev) => {
          const next = { ...parseFilters(prev), ...patch }
          if (!('page' in patch)) next.page = 1
          return toParams(next)
        },
        { replace: true },
      )
    },
    [setParams],
  )

  const reset = useCallback(() => {
    setParams(
      (prev) => {
        const { sort, view } = parseFilters(prev)
        return toParams({ ...defaultFilters, sort, view })
      },
      { replace: true },
    )
  }, [setParams])

  return { filters, update, reset }
}
