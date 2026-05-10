import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { FloatingActions } from '@/components/floating-actions'
import { Footer } from '@/components/footer'
import { AlertCircle, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Brokerage Information - Realtors360',
  description: 'Important brokerage terms, conditions, and professional guidelines for all real estate services and property transactions.',
  keywords: ['brokerage terms', 'real estate conditions', 'professional guidelines', 'property transaction'],
}

export default function BrokeragePage() {
  const sections = [
    {
      title: 'Services Overview',
      subsections: [
        {
          heading: 'Comprehensive Real Estate Consulting',
          content: 'Realtors360 provides professional real estate consulting services specializing in residential leasing, commercial property transactions, project management, and property advisory. Our team combines market expertise with personalized service to deliver exceptional results.'
        },
        {
          heading: 'Areas of Operation',
          content: 'We operate across the greater Mumbai metropolitan region including Mumbai, Thane, Navi Mumbai, Panvel, and surrounding areas. Our deep market knowledge ensures clients receive accurate information and optimized property solutions.'
        }
      ]
    },
    {
      title: 'Professional Standards',
      subsections: [
        {
          heading: 'RERA Compliance',
          content: 'All our operations comply with the Real Estate (Regulation and Development) Act, 2016 (RERA). We maintain full transparency in all transactions and maintain records as per regulatory requirements.'
        },
        {
          heading: 'Licensing & Credentials',
          content: 'Our team comprises qualified professionals with extensive real estate market experience. We maintain professional certifications and undergo continuous training to stay updated with market trends and regulatory changes.'
        },
        {
          heading: 'Ethical Practices',
          content: 'We adhere to strict ethical guidelines in all client interactions and property transactions. Our commitment to transparency ensures clients make informed decisions backed by accurate information and professional advice.'
        }
      ]
    },
    {
      title: 'Terms & Conditions',
      subsections: [
        {
          heading: 'Client Representation',
          content: 'Clients engage Realtors360 as their real estate advisor and consultant. The company represents buyer, seller, tenant, or landlord interests based on the agreed scope of work. Clear communication of representation is maintained throughout all transactions.'
        },
        {
          heading: 'Commission & Fees',
          content: 'Brokerage commission and consultation fees are discussed and agreed upon before engagement. All fees are transparent and documented. Payment terms follow standard real estate industry practices.'
        },
        {
          heading: 'Documentation',
          content: 'All property consultations, recommendations, and agreements are documented. Clients receive copies of all transaction documents. Full transparency is maintained regarding property status, legal clearances, and ownership details.'
        }
      ]
    },
    {
      title: 'Liability & Disclaimers',
      subsections: [
        {
          heading: 'Market Information',
          content: 'While we provide market analysis and property recommendations based on available information, actual market conditions can change. Prices mentioned are indicative and subject to market fluctuations. Clients are advised to verify all information independently.'
        },
        {
          heading: 'Property Due Diligence',
          content: 'Clients are responsible for conducting their own legal due diligence on properties. We advise clients to engage qualified legal advisors for property documentation verification. We provide market-based recommendations, not legal advice.'
        },
        {
          heading: 'Third-Party Information',
          content: 'Information provided by builders, developers, or other market participants is presented as received. We maintain no liability for inaccuracies in third-party information unless they result from our negligence.'
        }
      ]
    },
    {
      title: 'Transaction Safety',
      subsections: [
        {
          heading: 'Payment Protection',
          content: 'All property transactions involve proper documentation and registered agreements. Clients are advised to make payments only after proper legal verification. Direct fund transfers are recommended for transaction security.'
        },
        {
          heading: 'Possession & Title Transfer',
          content: 'All possession schedules and title transfers are documented in registered agreements. We ensure clients understand all terms before signing. Professional legal support is advised for document review.'
        }
      ]
    },
    {
      title: 'Confidentiality',
      subsections: [
        {
          heading: 'Client Privacy',
          content: 'All client information remains confidential. We do not share personal details, contact information, or transaction preferences with third parties without explicit consent. Client privacy protection is a core operational principle.'
        }
      ]
    }
  ]

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold text-foreground">
            Brokerage Information
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Important terms, conditions, and professional standards governing all our services and transactions.
          </p>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 px-4 bg-amber-50 border-y border-amber-200">
        <div className="max-w-6xl mx-auto flex gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-amber-900 mb-2">Important Notice</h3>
            <p className="text-amber-800">
              Please read all terms and conditions carefully before engaging our services. For any clarifications, contact our team directly.
            </p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-4xl mx-auto space-y-16">
          {sections.map((section, sectionIdx) => (
            <div key={sectionIdx} className="border-b border-border pb-12 last:border-b-0">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-8">{section.title}</h2>
              
              <div className="space-y-8">
                {section.subsections.map((subsection, subIdx) => (
                  <div key={subIdx} className="p-6 bg-card border border-border rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      {subsection.heading}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {subsection.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-12 px-4 bg-muted/30 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Contact for Clarifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">Phone Consultation</h3>
              <a href="tel:+919004155545" className="text-primary hover:underline text-lg font-medium">
                +91 9004155545
              </a>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">WhatsApp Support</h3>
              <a href="https://wa.me/919004155545" className="text-green-600 hover:underline text-lg font-medium">
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary/5 to-secondary/5 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-serif font-bold text-foreground">Ready to Engage Our Services?</h2>
          <p className="text-muted-foreground">Connect with our team to discuss your real estate needs and how we can assist you.</p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Start Your Consultation
          </a>
        </div>
      </section>

      <FloatingActions />
      <Footer />
    </main>
  )
}
