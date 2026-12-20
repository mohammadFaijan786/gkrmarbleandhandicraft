import { useCallback, useEffect, useState } from 'react'

const KEY = 'gkr:wishlist'

const read = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/** Wishlist of product ids, remembered in this browser only (no account/backend yet). */
export function useWishlist() {
  const [ids, setIds] = useState(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids))
    } catch {
      /* storage blocked: wishlist still works for this visit */
    }
  }, [ids])

  const toggle = useCallback(
    (id) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])),
    [],
  )
  const has = useCallback((id) => ids.includes(id), [ids])
  return { has, toggle }
}
