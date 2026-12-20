import { cn } from '@/lib/cn'
import Container from './Container'

const tones = {
  dark: 'bg-espresso text-ivory',
  deep: 'bg-espresso-950 text-ivory',
  light: 'bg-ivory text-espresso',
  paper: 'bg-ivory-100 text-espresso',
}

const spacings = {
  default: 'py-20 md:py-28 lg:py-36',
  tight: 'py-10 md:py-12 lg:py-14',
  none: '',
}

/** Page section with tone + consistent vertical rhythm. Wraps children in Container unless `contained={false}`. */
export default function Section({
  tone = 'dark',
  spacing = 'default',
  contained = true,
  className,
  containerClassName,
  children,
  ...props
}) {
  return (
    <section className={cn(spacings[spacing], tones[tone], className)} {...props}>
      {contained ? <Container className={containerClassName}>{children}</Container> : children}
    </section>
  )
}
