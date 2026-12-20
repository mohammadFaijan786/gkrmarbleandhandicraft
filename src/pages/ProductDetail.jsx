import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import { LazyMotion, domMax } from 'framer-motion'
import { getCategory, getProduct, getRelated } from '@/config/products'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useWishlist } from '@/hooks/useWishlist'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import ExploreBanner from '@/components/shop/ExploreBanner'
import ProductGallery from '@/components/shop/ProductGallery'
import ProductInfo from '@/components/shop/ProductInfo'
import ProductTabs from '@/components/shop/ProductTabs'
import ShopCtaBand from '@/components/shop/ShopCtaBand'
import ShopProductCard from '@/components/shop/ShopProductCard'

function ProductNotFound() {
  usePageMeta({ title: 'Product not found' })
  return (
    <Section tone="paper" spacing="none" className="pt-40 pb-24">
      <h1 className="text-display-md font-semibold">We could not find that product</h1>
      <p className="mt-4 max-w-xl text-lead text-espresso-700">It may have been removed, or the link is mistyped.</p>
      <Button to="/collections" className="mt-8">
        Back to collections
      </Button>
    </Section>
  )
}

function ProductView({ product }) {
  const root = useRef(null)
  const wishlist = useWishlist()
  const category = getCategory(product.category)
  const related = getRelated(product)

  usePageMeta({ title: product.name, description: product.short })
  useScrollReveal(root)

  return (
    <LazyMotion features={domMax} strict>
      <div ref={root}>
        <Section tone="paper" spacing="none" className="pt-32 pb-12 md:pt-36 lg:pb-16">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Collections', to: '/collections' },
              { label: category.label, to: `/collections?category=${category.id}` },
              { label: product.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <ProductGallery images={product.images} name={product.name} />
            <ProductInfo product={product} />
          </div>
          <div className="mt-14">
            <ProductTabs product={product} />
          </div>
        </Section>

        <Section tone="paper" spacing="tight" className="border-t border-gold/20">
          <div data-reveal>
            <SectionHeading
              tone="light"
              align="center"
              title="Related Items"
              description="You may also like these elegant creations."
            />
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((p) => (
              <li key={p.id} data-reveal>
                <ShopProductCard product={p} wished={wishlist.has(p.id)} onToggleWish={wishlist.toggle} />
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="paper" spacing="tight">
          <ExploreBanner />
        </Section>

        <ShopCtaBand />
      </div>
    </LazyMotion>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  // key = slug: moving between related products remounts the view, so gallery, quantity and reveals all reset.
  return product ? <ProductView key={slug} product={product} /> : <ProductNotFound />
}
