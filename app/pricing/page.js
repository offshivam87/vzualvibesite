import React from 'react'
import PricingClient from './PricingClient'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Pricing Plans | VzualVibe — Affordable Video & Web Packages',
  description: 'Explore VzualVibe\'s fixed monthly pricing plans for video editing, PR & branding, and full business growth. Transparent pricing, no hidden fees.',
  keywords: 'VzualVibe Pricing, Video Editing Packages, Web Development Pricing, Monthly Plans Gorakhpur',
  alternates: {
    canonical: 'https://vzualvibe.in/pricing',
  },
  openGraph: {
    title: 'VzualVibe Pricing — Ready-Made Packages',
    description: 'Choose the perfect plan for your brand. Growth, Branding, or Business Growth — all starting at ₹18,000/mo.',
    url: 'https://vzualvibe.in/pricing',
    siteName: 'VzualVibe',
    locale: 'en_IN',
    type: 'website',
  },
}

const PricingPage = () => {
  return (
    <>
      <PricingClient />
      <Footer />
    </>
  )
}

export default PricingPage
