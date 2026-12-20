import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductCard from '@/components/cards/ProductCard'

export default function ProductShowcase({ title, description, items, tone = 'paper', to }) {
  return (
    <Section tone={tone}>
      <SectionHeading
        title={title}
        description={description}
        tone={tone === 'dark' || tone === 'deep' ? 'dark' : 'light'}
      />
      <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.id}>
            <ProductCard item={item} to={to} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
