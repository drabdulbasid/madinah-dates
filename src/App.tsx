import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
import { Meta } from '@/components/Meta'
import { SiteFooter, SiteHeader } from '@/components/SiteShell'

const Varieties = lazy(() => import('@/pages/Varieties'))
const Company = lazy(() => import('@/pages/Company'))
const Export = lazy(() => import('@/pages/Export'))
const Contact = lazy(() => import('@/pages/Contact'))
const Order = lazy(() => import('@/pages/Order'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  return <>
    <SiteHeader />
    <Suspense fallback={<main className="min-h-[60vh] px-gutter py-24 text-center text-muted-foreground">Loading page…</main>}>
      <Routes>
        <Route index element={<><Meta title="Madinah Dates | Saudi dates for wholesale and export" description="Explore Saudi date varieties and prepare a wholesale or export inquiry with Madinah Dates." /><Home /></>} />
        <Route path="varieties" element={<><Meta title="Saudi date varieties | Madinah Dates" description="Compare Medjool, Ajwa, Safawi, Sukkari and Khalas dates for wholesale and retail supply." /><Varieties /></>} />
        <Route path="company" element={<><Meta title="Madinah Dates | Sourcing and quality" description="Learn how Madinah Dates approaches Saudi date selection, grading and preparation for buyers." /><Company /></>} />
        <Route path="export" element={<><Meta title="Date export services | Madinah Dates" description="Understand the steps involved in preparing Saudi dates for wholesale and export orders." /><Export /></>} />
        <Route path="contact" element={<><Meta title="Wholesale date inquiry | Madinah Dates" description="Tell Madinah Dates what variety and volume you are sourcing for your wholesale or export inquiry." /><Contact /></>} />
        <Route path="order" element={<><Meta title="Online date order request | Madinah Dates" description="Choose Saudi date varieties, enter a quantity and share delivery and preferred payment details for an order review." /><Order /></>} />
        <Route path="*" element={<><Meta title="Page not found | Madinah Dates" description="This Madinah Dates address could not be found. Return to the date range and buyer information." /><NotFound /></>} />
      </Routes>
    </Suspense>
    <SiteFooter />
  </>
}
