import { getPage } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import Container from '@/components/ui/Container'

/** Temporary page body used until each page is designed. Reads title/description from config/site.js. */
export default function PagePlaceholder({ routeKey, planned = [] }) {
  const page = getPage(routeKey)
  usePageMeta(page)

  return (
    <div className="pt-36 pb-28 lg:pt-44">
      <Container>
        <h1 className="max-w-4xl text-display-lg">{page.title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-espresso-600">{page.description}</p>

        {planned.length > 0 && (
          <div className="mt-16 max-w-2xl border-t border-gold/25 pt-8">
            <h2 className="font-display text-2xl text-gold-700">Planned for this page</h2>
            <ul className="mt-5 space-y-3 text-espresso-600">
              {planned.map((item) => (
                <li key={item} className="border-b border-gold/10 pb-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </div>
  )
}
