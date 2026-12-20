import { usePageMeta } from '@/hooks/usePageMeta'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function NotFound() {
  usePageMeta({ title: 'Page not found' })

  return (
    <div className="pt-36 pb-28 lg:pt-44">
      <Container>
        <h1 className="text-display-lg">This page does not exist</h1>
        <p className="mt-6 max-w-xl text-lead text-espresso-600">
          The link may be old or mistyped. Head back to the homepage.
        </p>
        <Button to="/" className="mt-10">
          Go to homepage
        </Button>
      </Container>
    </div>
  )
}
