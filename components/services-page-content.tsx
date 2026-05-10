'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Building2, Home, Briefcase, Lightbulb, CheckCircle2, ArrowRight, Zap, Target } from 'lucide-react'

const serviceGroups = [
  {
    title: 'Residential Solutions',
    icon: Home,
    description: 'Premium residential property expertise',
    color: 'from-blue-500 to-cyan-500',
    services: [
      {
        name: 'Residential Leasing & Selling',
        description: 'Access premium residential properties across Mumbai, Thane, Navi Mumbai, and Panvel with our curated portfolio of luxury apartments and homes.',
        features: ['Prime locations', 'Luxury properties', 'Expert guidance']
      },
      {
        name: 'Interior Space Fit-out Management',
        description: 'Transform residential spaces into personalized sanctuaries with comprehensive interior design and premium renovation services.',
        features: ['Custom design', 'Premium materials', 'Quality finish']
      }
    ]
  },
  {
    title: 'Commercial Solutions',
    icon: Building2,
    description: 'Strategic commercial real estate consulting',
    color: 'from-amber-500 to-orange-500',
    services: [
      {
        name: 'Commercial Leasing & Selling',
        description: 'Strategic guidance for office spaces, retail outlets, and commercial properties in prime business districts.',
        features: ['Prime offices', 'Retail spaces', 'Strategic locations']
      },
      {
        name: 'Project Management',
        description: 'End-to-end project management expertise ensuring timely delivery, budget optimization, and quality excellence.',
        features: ['Timeline accuracy', 'Budget control', 'Quality assurance']
      }
    ]
  },
  {
    title: 'Property Management',
    icon: Zap,
    description: 'Professional maintenance and operations',
    color: 'from-green-500 to-teal-500',
    services: [
      {
        name: 'Facility Management',
        description: 'Comprehensive facility management solutions ensuring optimal property maintenance and operational efficiency.',
        features: ['24/7 support', 'Preventive care', 'Efficient operations']
      },
      {
        name: 'Snagging Management',
        description: 'Detailed property inspection and defect management to ensure quality standards before handover.',
        features: ['Thorough inspection', 'Quality check', 'Timely resolution']
      },
      {
        name: 'Digital Marketing',
        description: 'Strategic digital marketing campaigns to maximize property visibility and attract qualified buyers or tenants.',
        features: ['Online visibility', 'Targeted reach', 'Lead generation']
      }
    ]
  },
  {
    title: 'Consulting & Advisory',
    icon: Target,
    description: 'Expert guidance and strategic advice',
    color: 'from-purple-500 to-pink-500',
    services: [
      {
        name: 'Property Consulting',
        description: 'Expert investment advice and market analysis for informed property decisions in the Mumbai metropolitan region.',
        features: ['Market insights', 'Investment strategy', 'ROI analysis']
      },
      {
        name: 'Architecture & Design',
        description: 'Innovative architectural solutions combining technical expertise with creative vision for stunning results.',
        features: ['Modern design', 'Sustainable', 'Innovative']
      },
      {
        name: 'Consulting Services',
        description: 'Strategic consulting to guide your decisions and maximize your real estate investments and opportunities.',
        features: ['Expert advice', 'Strategic planning', 'Growth focused']
      }
    ]
  }
]

export function ServicesPageContent() {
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
    <div className="flex-1">
      {/* Hero Section */}
      <motion.section
        className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/5 to-background pt-20 pb-12 px-4 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
            animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
            animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <motion.div
          className="max-w-4xl mx-auto text-center space-y-6 relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground"
          >
            Our Services
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Comprehensive real estate solutions tailored to your residential, commercial, or investment needs.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* Services Sections */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto space-y-24">
          {serviceGroups.map((group, groupIdx) => {
            const GroupIcon = group.icon
            return (
              <motion.div
                key={groupIdx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: groupIdx * 0.1 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                {/* Group Header */}
                <motion.div
                  className="mb-12"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      className={`p-3 bg-gradient-to-br ${group.color} rounded-xl`}
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <GroupIcon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h2 className="text-4xl font-serif font-bold text-foreground">{group.title}</h2>
                      <p className="text-muted-foreground">{group.description}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                  className="grid md:grid-cols-2 gap-8"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {group.services.map((service, serviceIdx) => (
                    <motion.div
                      key={serviceIdx}
                      variants={itemVariants}
                      className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-8 hover:border-primary/50 transition-all duration-300"
                      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Gradient background on hover */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
                      />

                      {/* Content */}
                      <div className="relative z-10 space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-2xl font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                              {service.name}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                          <motion.div
                            className={`w-10 h-10 rounded-full bg-gradient-to-br ${group.color} flex items-center justify-center flex-shrink-0`}
                            whileHover={{ scale: 1.2, rotate: 15 }}
                            transition={{ duration: 0.2 }}
                          >
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </motion.div>
                        </div>

                        {/* Features */}
                        <div className="space-y-2 pt-4 border-t border-border/50">
                          {service.features.map((feature, featureIdx) => (
                            <motion.div
                              key={featureIdx}
                              className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: featureIdx * 0.05 }}
                              viewport={{ once: true }}
                            >
                              <motion.div
                                className="w-1.5 h-1.5 rounded-full bg-primary"
                                whileHover={{ scale: 1.5 }}
                              />
                              {feature}
                            </motion.div>
                          ))}
                        </div>

                        {/* CTA */}
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="pt-4"
                        >
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold group/link"
                          >
                            Learn More
                            <motion.div
                              animate={{ x: [0, 5, 0] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              <ArrowRight className="w-4 h-4" />
                            </motion.div>
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Group Divider */}
                {groupIdx < serviceGroups.length - 1 && (
                  <motion.div
                    className="mt-24 h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: 80 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    viewport={{ once: true }}
                  />
                )}
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-4 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-4xl font-serif font-bold text-foreground">
              Ready to Find Your Perfect Property?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with our expert team today and discover tailored solutions for your real estate needs.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Get Started Today
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>
    </div>
  )
}
