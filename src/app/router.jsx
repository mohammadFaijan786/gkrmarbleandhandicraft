import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/components/layout/MainLayout'
import RouteError from './RouteError'

/** Route-level code splitting: each page is its own chunk. */
const page = (importer) => async () => ({ Component: (await importer()).default })

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <div className="min-h-svh bg-cream" />,
    children: [
      { index: true, lazy: page(() => import('@/pages/Home')) },
      { path: 'about', lazy: page(() => import('@/pages/About')) },
      { path: 'collections', lazy: page(() => import('@/pages/Collections')) },
      { path: 'collections/:slug', lazy: page(() => import('@/pages/ProductDetail')) },
      { path: 'projects', lazy: page(() => import('@/pages/Projects')) },
      { path: 'process', lazy: page(() => import('@/pages/Process')) },
      { path: 'experience-centre', lazy: page(() => import('@/pages/ExperienceCentre')) },
      { path: 'journal', lazy: page(() => import('@/pages/Journal')) },
      { path: 'contact', lazy: page(() => import('@/pages/Contact')) },
      { path: '*', lazy: page(() => import('@/pages/NotFound')) },
    ],
  },
])
