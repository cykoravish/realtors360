import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { FloatingActions } from '@/components/floating-actions'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Realtors360 - Get Professional Real Estate Consultation',
  description: 'Contact Realtors360 for premium real estate consulting in Mumbai. Reach us via phone, email, WhatsApp, or schedule a consultation online.',
  keywords: ['contact realtors360', 'real estate consultation', 'property inquiry', 'contact form', 'phone'],
}

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 9004155545',
      action: 'tel:+919004155545',
      label: 'Call Now'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: '+91 9004155545',
      action: 'https://wa.me/919004155545',
      label: 'Message on WhatsApp',
      external: true
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@realtors360.in',
      action: 'mailto:info@realtors360.in',
      label: 'Send Email'
    },
    {
      icon: MapPin,
      title: 'Office',
      value: 'Mumbai, Maharashtra',
      action: null,
      label: 'Get Directions'
    }
  ]

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold text-foreground">
            Get in Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let us help you find your perfect property or investment opportunity in the Mumbai metropolitan region.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactMethods.map((method, idx) => {
              const Icon = method.icon
              return (
                <div key={idx} className="p-6 bg-card border border-border rounded-xl hover:shadow-md transition-all">
                  <Icon className="w-8 h-8 text-secondary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{method.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{method.value}</p>
                  {method.action && (
                    <a
                      href={method.action}
                      {...(method.external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      {method.label} →
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 px-4 bg-muted/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Send us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and our team will get back to you within 24 hours with tailored solutions for your real estate needs.
              </p>
              <ContactForm />
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Why Contact Us?</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold">✓</span>
                    <span>Expert guidance from 10+ years of experience</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold">✓</span>
                    <span>Access to premium property portfolio</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold">✓</span>
                    <span>Transparent and ethical practices</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold">✓</span>
                    <span>Personalized investment strategies</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold">✓</span>
                    <span>End-to-end transaction support</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex gap-3 items-start">
                  <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Response Time</h4>
                    <p className="text-sm text-muted-foreground">
                      We typically respond to all inquiries within 24 hours during business days. For urgent matters, call us directly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-secondary/5 border border-secondary/20 rounded-lg">
                <h4 className="font-semibold text-foreground mb-3">Service Areas</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Greater Mumbai</p>
                  <p>• Thane Region</p>
                  <p>• Navi Mumbai</p>
                  <p>• Panvel & Surrounding Areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8 text-center">Visit Our Office</h2>
          <div className="rounded-xl overflow-hidden shadow-lg h-96 bg-muted border border-border flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Located in Mumbai Metropolitan Region
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Contact us for office address and appointment scheduling
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-muted/30 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              {
                q: 'How much does consultation cost?',
                a: 'Initial consultation is complimentary. We discuss your needs and provide preliminary guidance at no charge.'
              },
              {
                q: 'What documents do I need for property purchase?',
                a: 'We guide you through the entire documentation process. It includes ID proof, financial statements, and property-specific documents.'
              },
              {
                q: 'Do you handle rental properties?',
                a: 'Yes, we specialize in both purchase and rental properties across residential and commercial sectors.'
              },
              {
                q: 'How long does the property transaction take?',
                a: 'Typically 2-4 months depending on property complexity and documentation. We accelerate the process with efficient management.'
              }
            ].map((item, idx) => (
              <details key={idx} className="p-6 bg-card border border-border rounded-lg group">
                <summary className="font-semibold text-foreground cursor-pointer flex justify-between items-center">
                  {item.q}
                  <span className="text-secondary group-open:rotate-180 transition-transform">→</span>
                </summary>
                <p className="text-muted-foreground mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary/5 to-secondary/5 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-serif font-bold text-foreground">Ready to Explore Opportunities?</h2>
          <p className="text-lg text-muted-foreground">Connect with our team today for expert guidance on your real estate journey.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="tel:+919004155545"
              className="px-8 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Call Us Now
            </a>
            <a
              href="https://wa.me/919004155545"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <FloatingActions />
      <Footer />
    </main>
  )
}
