'use client'

import Link from 'next/link'
import { ChevronDown, Home, Building2, Briefcase } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const serviceGroups = [
  {
    title: 'Residential Solutions',
    description: 'Premium housing and residential property expertise',
    icon: Home,
    services: [
      {
        name: 'Residential Leasing & Selling',
        description: 'Access to prime residential properties across Mumbai, Thane, Navi Mumbai, and Panvel with our curated portfolio of luxury apartments and homes.'
      },
      {
        name: 'Interior Design & Fit-Out',
        description: 'Transform residential spaces into personalized sanctuaries with our comprehensive interior design and premium renovation services.'
      }
    ]
  },
  {
    title: 'Commercial Solutions',
    description: 'Strategic commercial real estate consulting',
    icon: Building2,
    services: [
      {
        name: 'Commercial Leasing & Sales',
        description: 'Strategic guidance for office spaces, retail outlets, and commercial properties in prime business districts.'
      },
      {
        name: 'Project Management',
        description: 'End-to-end project management expertise ensuring timely delivery, budget optimization, and quality excellence.'
      }
    ]
  },
  {
    title: 'Consulting & Management',
    description: 'Professional expertise and ongoing support',
    icon: Briefcase,
    services: [
      {
        name: 'Property Consulting',
        description: 'Expert investment advice and market analysis for informed property decisions in the Mumbai metropolitan region.'
      },
      {
        name: 'Facility Management',
        description: 'Comprehensive facility management solutions ensuring optimal property maintenance and operational efficiency.'
      }
    ]
  }
]

export function ServicesSection() {
  const [expandedGroup, setExpandedGroup] = useState<number>(0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section id="services" className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          className="space-y-3 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p variants={itemVariants} className="text-sm font-medium text-secondary uppercase tracking-wide">Our Expertise</motion.p>
          <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
            Comprehensive Real Estate Services
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From residential transitions to corporate relocations, we deliver tailored solutions across every segment of the real estate market.
          </motion.p>
        </motion.div>

        {/* Service Groups */}
        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {serviceGroups.map((group, groupIndex) => {
            const IconComponent = group.icon
            return (
              <motion.div
                key={groupIndex}
                variants={itemVariants}
                className="border border-border rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                {/* Group Header */}
                <motion.button
                  onClick={() => setExpandedGroup(expandedGroup === groupIndex ? -1 : groupIndex)}
                  className="w-full p-6 flex items-start justify-between hover:bg-muted/30 transition-colors"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-start gap-4 text-left">
                    <motion.div
                      className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IconComponent className="w-6 h-6 text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-foreground">{group.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{group.description}</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedGroup === groupIndex ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1"
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  </motion.div>
                </motion.button>

                {/* Group Services */}
                <AnimatePresence>
                  {expandedGroup === groupIndex && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="border-t border-border bg-muted/20"
                    >
                      <div className="px-6 py-5 space-y-5">
                        {group.services.map((service, serviceIndex) => (
                          <motion.div
                            key={serviceIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: serviceIndex * 0.05, duration: 0.3 }}
                            className="pb-5 last:pb-0 last:border-0 border-b border-border/50 group/service"
                          >
                            <h4 className="font-semibold text-foreground mb-2 text-lg group-hover/service:text-primary transition-colors">
                              {service.name}
                            </h4>
                            <p className="text-muted-foreground leading-relaxed">
                              {service.description}
                            </p>
                          </motion.div>
                        ))}
                        
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15, duration: 0.3 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-block mt-4"
                        >
                          <Link href="/services" className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm shadow-md hover:shadow-lg">
                            Learn More
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-12 p-8 bg-gradient-to-r from-primary/5 to-secondary/5 border border-border rounded-2xl text-center group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
        >
          <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Ready to Transform Your Real Estate Strategy?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Connect with our expert team to discuss your property needs and discover tailored solutions.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/services" className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg">
              View All Services
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
