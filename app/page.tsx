import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ServicesSection } from '@/components/services-section'
import { FeaturedPropertiesSection } from '@/components/featured-properties-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { CTASection } from '@/components/cta-section'
import { FloatingActions } from '@/components/floating-actions'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Realtors360 - Premium Real Estate Consulting in Mumbai',
  description: 'Discover premium real estate opportunities in Mumbai, Thane, Navi Mumbai & Panvel. Expert consulting for residential & commercial properties. Trusted by 1000+ clients.',
  keywords: ['real estate Mumbai', 'property consultant', 'residential properties', 'commercial leasing', 'investment consulting', 'Navi Mumbai properties', 'Thane real estate'],
  openGraph: {
    title: 'Realtors360 - Premium Real Estate Consulting',
    description: 'Trusted real estate expertise in the Mumbai metropolitan region',
    type: 'website',
    url: 'https://realtors360.in',
  },
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedPropertiesSection />
      <TestimonialsSection />
      <CTASection />
      <FloatingActions />
      <Footer />
    </main>
  )
}
