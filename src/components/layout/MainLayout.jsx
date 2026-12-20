import { Outlet, useLocation } from 'react-router-dom'
import { getPageByPath } from '@/config/site'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import EnquiryProvider from '@/components/enquiry/EnquiryProvider'
import EnquirySection from '@/components/sections/EnquirySection'

export default function MainLayout() {
  const { pathname } = useLocation()
  const showEnquiry = getPageByPath(pathname)?.showEnquirySection !== false
  return (
    <EnquiryProvider>
      <div className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-gold focus:px-4 focus:py-2 focus:text-espresso-950"
        >
          Skip to content
        </a>
        <ScrollToTop />
        <Navbar />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        {showEnquiry && <EnquirySection />}
        <Footer />
      </div>
    </EnquiryProvider>
  )
}
