'use client'

import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import TrustedBy from '@/components/landing/TrustedBy'
import Stats from '@/components/landing/Stats'
import ProductsGrid from '@/components/landing/ProductsGrid'
import Features from '@/components/landing/Features'
import WorldMap from '@/components/landing/WorldMap'
import Testimonials from '@/components/landing/Testimonials'
import PricingPreview from '@/components/landing/PricingPreview'
import FAQ from '@/components/landing/FAQ'
import CTA from '@/components/landing/CTA'
import Footer from '@/components/landing/Footer'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#030712]">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Stats />
      <ProductsGrid />
      <Features />
      <WorldMap />
      <Testimonials />
      <PricingPreview />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}