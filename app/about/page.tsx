import type { Metadata } from 'next'
import Image from 'next/image'
import { Award, Users, TrendingUp, MapPin } from 'lucide-react'
import { Header } from '@/components/header'
import { FloatingActions } from '@/components/floating-actions'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'About Realtors360 - Premium Real Estate Consultancy in Mumbai',
  description: 'Learn about Realtors360, a trusted real estate consulting firm serving Mumbai metropolitan region with 10+ years of expertise in residential and commercial properties.',
  keywords: ['about realtors360', 'real estate consultancy', 'Mumbai property experts', 'professional consultants'],
}

export default function AboutPage() {
  const credentials = [
    { icon: Award, value: '10+', label: 'Years', detail: 'Professional Excellence' },
    { icon: Users, value: '1000+', label: 'Clients', detail: 'Satisfied Investors' },
    { icon: TrendingUp, value: '500+', label: 'Projects', detail: 'Successfully Delivered' },
    { icon: MapPin, value: '3', label: 'Regions', detail: 'Greater Mumbai' },
  ]

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold text-foreground">
            About Realtors360
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted real estate expertise serving the Mumbai metropolitan region since day one.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/property-residential.jpg"
                alt="Realtors360 office"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold text-foreground">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                Realtors360 was founded with a vision to transform the real estate consulting landscape in the Mumbai metropolitan region. With over a decade of combined expertise, our team brings professional excellence, market knowledge, and client-focused solutions to every engagement.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We specialize in connecting investors, residents, and businesses with premium properties while providing strategic guidance through every step of their real estate journey.
              </p>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="p-8 bg-primary/5 rounded-xl border border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver exceptional real estate consulting services that empower our clients to make informed investment decisions and achieve their property goals through transparency, expertise, and personalized support.
              </p>
            </div>
            <div className="p-8 bg-secondary/5 rounded-xl border border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To become the most trusted real estate consultancy in the Mumbai metropolitan region, recognized for our professional excellence, ethical practices, and transformative impact on the lives of our clients.
              </p>
            </div>
          </div>

          {/* Credentials */}
          <div className="mb-20">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-12 text-center">Why Choose Us</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {credentials.map((cred, idx) => {
                const Icon = cred.icon
                return (
                  <div key={idx} className="p-6 bg-card border border-border rounded-xl hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <Icon className="w-6 h-6 text-secondary flex-shrink-0" />
                      <div>
                        <div className="font-serif text-3xl font-bold text-primary">{cred.value}</div>
                        <p className="text-sm font-semibold text-foreground">{cred.label}</p>
                        <p className="text-xs text-muted-foreground">{cred.detail}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-border">
            <div className="text-center py-6">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">Award-Winning</div>
              <p className="text-muted-foreground">Recognized excellence in real estate consulting</p>
            </div>
            <div className="text-center py-6">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">RERA Registered</div>
              <p className="text-muted-foreground">Fully compliant and certified professionals</p>
            </div>
            <div className="text-center py-6">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">100% Transparent</div>
              <p className="text-muted-foreground">Ethical practices in every transaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary/5 to-secondary/5 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-serif font-bold text-foreground">Ready to Work Together?</h2>
          <p className="text-lg text-muted-foreground">Let us help you achieve your real estate goals with professional expertise and personalized service.</p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>

      <FloatingActions />
      <Footer />
    </main>
  )
}
