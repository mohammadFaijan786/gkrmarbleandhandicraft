import clsx from 'clsx'

/** Tiny className joiner. Swap for tailwind-merge later if variants start clashing. */
export const cn = (...args) => clsx(args)
