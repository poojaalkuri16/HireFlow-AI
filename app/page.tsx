'use client'

import { Navigation } from '@/components/landing/navigation'
import { HeroSection } from '@/components/landing/hero-section'
import { Features } from '@/components/landing/features'
import { Statistics } from '@/components/landing/statistics'
import { CTA } from '@/components/landing/cta'
import { Footer } from '@/components/global/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <Statistics />
      <Features />
      <CTA />
      <Footer />
    </main>
  )
}
