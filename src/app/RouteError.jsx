import { useRouteError } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function RouteError() {
  const error = useRouteError()
  if (import.meta.env.DEV) console.error(error)

  return (
    <div className="grid min-h-svh place-items-center bg-cream">
      <Container className="text-center">
        <h1 className="text-display-md">Something went wrong</h1>
        <p className="mx-auto mt-5 max-w-md text-espresso-600">The page failed to load. Reload and try again.</p>
        <Button onClick={() => window.location.reload()} className="mt-8">
          Reload page
        </Button>
      </Container>
    </div>
  )
}
