import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { FloatingActions } from '@/components/floating-actions'
import { Footer } from '@/components/footer'
import { ServicesPageContent } from '@/components/services-page-content'

export const metadata: Metadata = {
  title: 'Services - Realtors360 Real Estate Consulting',
  description: 'Comprehensive real estate services including residential leasing, commercial property consulting, project management, and facility management in Mumbai.',
  keywords: ['real estate services', 'property consulting', 'commercial leasing', 'residential properties', 'project management'],
}

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <ServicesPageContent />
      <FloatingActions />
      <Footer />
    </main>
  )
}
