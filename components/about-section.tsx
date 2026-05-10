'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Award, TrendingUp, MapPin, Briefcase, Star, Shield, Handshake, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function AboutSection() {
  const credentials = [
    { icon: Award, value: '10+', label: 'Years', detail: 'Professional Excellence' },
    { icon: Briefcase, value: '500+', label: 'Projects', detail: 'Successfully Delivered' },
    { icon: TrendingUp, value: '1000+', label: 'Clients', detail: 'Satisfied Investors' },
    { icon: MapPin, value: '3', label: 'Regions', detail: 'Greater Mumbai Region' },
  ]

  const badges = [
    { icon: Star, title: 'Award-Winning', desc: 'Recognized excellence in real estate consulting' },
    { icon: Shield, title: 'RERA Registered', desc: 'Fully compliant certified professionals' },
    { icon: Handshake, title: '100% Transparent', desc: 'Ethical practices in every transaction' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  }

  return (
    <section id="about" className="w-full py-16 sm:py-20 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-secondary border border-secondary/30 rounded-full px-4 py-1.5 mb-4">
            About Realtors360
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground max-w-2xl mx-auto leading-tight">
            Trusted Real Estate Expertise in Mumbai
          </h2>
        </motion.div>

        {/* Main Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-14"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Left - Image with overlay stats */}
          <motion.div variants={itemVariants} className="relative">
            {/* Main image */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/property-residential.jpg"
                alt="Premium residential property portfolio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Floating stat card - bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg"
              >
                <p className="text-2xl font-serif font-bold text-primary">1000+</p>
                <p className="text-xs text-muted-foreground font-medium">Satisfied Clients</p>
              </motion.div>

              {/* Floating stat card - top right */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg"
              >
                <p className="text-2xl font-serif font-bold text-primary-foreground">10+</p>
                <p className="text-xs text-primary-foreground/80 font-medium">Years Experience</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-4 text-muted-foreground">
              <p className="text-base sm:text-lg leading-relaxed">
                We are India&apos;s leading real estate consultancy serving the Mumbai metropolitan region. With over a decade of proven expertise, we specialize in connecting investors, residents, and businesses with premium properties across Thane, Navi Mumbai, and Panvel.
              </p>
              <p className="text-base sm:text-lg leading-relaxed">
                Our commitment goes beyond transactions — we provide strategic guidance, expert market analysis, and personalized solutions tailored to your unique needs.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {credentials.map((cred, idx) => {
                const Icon = cred.icon
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
                    transition={{ duration: 0.2 }}
                    className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl border border-border/50 hover:border-primary/40 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors flex-shrink-0">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <div className="font-serif text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          {cred.value}
                        </div>
                        <p className="text-sm font-semibold text-foreground">{cred.label}</p>
                        <p className="text-sm text-muted-foreground">{cred.detail}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* CTA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="inline-block pt-2"
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg text-sm sm:text-base"
              >
                Learn More About Us
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-10 border-t border-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {badges.map((badge, idx) => {
            const Icon = badge.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.08)' }}
                transition={{ duration: 0.2 }}
                className="flex sm:flex-col items-center sm:items-center gap-4 sm:gap-3 p-5 sm:p-6 sm:text-center bg-gradient-to-br from-muted/40 to-background rounded-2xl border border-border/50 hover:border-primary/40 group transition-all"
              >
                <div className="flex-shrink-0 p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-foreground mb-1">{badge.title}</h3>
                  <p className="text-muted-foreground text-sm">{badge.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}