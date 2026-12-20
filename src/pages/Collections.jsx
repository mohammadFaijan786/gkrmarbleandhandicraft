import { useMemo, useRef, useState } from 'react'
import { LazyMotion, domMax } from 'framer-motion'
import { products } from '@/config/products'
import { getPage } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useEnquiry } from '@/hooks/useEnquiry'
import { useProductFilters } from '@/hooks/useProductFilters'
import { useWishlist } from '@/hooks/useWishlist'
import { applyFilters, PAGE_SIZE } from '@/lib/products'
import PageHero from '@/components/ui/PageHero'
import Pagination from '@/components/ui/Pagination'
import Section from '@/components/ui/Section'
import CategoryTabs from '@/components/shop/CategoryTabs'
import CustomDesignPromo from '@/components/shop/CustomDesignPromo'
import FilterDrawer from '@/components/shop/FilterDrawer'
import FilterPanel from '@/components/shop/FilterPanel'
import ProductGrid from '@/components/shop/ProductGrid'
import ShopCtaBand from '@/components/shop/ShopCtaBand'
import SortBar from '@/components/shop/SortBar'

export default function Collections() {
  usePageMeta(getPage('collections'))
  const { open } = useEnquiry()
  const { filters, update, reset } = useProductFilters()
  const wishlist = useWishlist()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const topRef = useRef(null)

  const filtered = useMemo(() => applyFilters(products, filters), [filters])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const page = Math.min(filters.page, pageCount)
  const start = (page - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  const goToPage = (n) => {
    update({ page: n })
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    topRef.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
  }

  const panel = <FilterPanel filters={filters} update={update} reset={reset} />

  return (
    <LazyMotion features={domMax} strict>
      <PageHero
        eyebrow="Our collections"
        title="Timeless Marble Creations"
        text="Explore our exquisite collection of marble temples, mandir designs, stone decor and more."
        image="/images/shop/hero.webp"
        imageAlt="A GKR marble pooja room with a carved mandir"
        cta={{ label: 'Get a Quote', onClick: open }}
      />

      <Section tone="paper" spacing="tight">
        <CategoryTabs value={filters.category} onChange={(category) => update({ category })} />

        <div ref={topRef} className="mt-10 grid scroll-mt-28 gap-8 lg:grid-cols-[17rem_1fr] xl:grid-cols-[18rem_1fr]">
          <aside className="hidden space-y-6 lg:block">
            {panel}
            <CustomDesignPromo />
          </aside>

          <div>
            <h2 className="sr-only">Products</h2>
            <SortBar
              from={filtered.length ? start + 1 : 0}
              to={start + visible.length}
              total={filtered.length}
              sort={filters.sort}
              view={filters.view}
              onSort={(sort) => update({ sort })}
              onView={(view) => update({ view, page })}
              onOpenFilters={() => setDrawerOpen(true)}
            />
            <div className="mt-6">
              <ProductGrid items={visible} view={filters.view} wishlist={wishlist} onReset={reset} />
            </div>
            <Pagination page={page} pageCount={pageCount} onChange={goToPage} />
            <div className="mt-10 lg:hidden">
              <CustomDesignPromo />
            </div>
          </div>
        </div>
      </Section>

      <ShopCtaBand />

      <FilterDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} resultCount={filtered.length}>
        {panel}
      </FilterDrawer>
    </LazyMotion>
  )
}
