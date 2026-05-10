'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award, MapPin, Home } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-mumbai-skyline.jpg"
          alt="Mumbai skyline - Premium real estate backdrop"
          fill
          className="object-cover object-center"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40"></div>
        <div className="absolute inset-0 bg-radial-gradient-center opacity-20"></div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 py-20 text-white space-y-10 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Location Badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 group">
          <motion.div whileHover={{ rotate: 20 }} transition={{ duration: 0.2 }}>
            <MapPin className="w-4 h-4 text-secondary" />
          </motion.div>
          <p className="text-sm font-medium">Serving Mumbai Metropolitan Region</p>
        </motion.div>

        {/* Main Heading */}
        <motion.div variants={itemVariants} className="space-y-3">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-balance leading-tight">
            Premium Real Estate Solutions for Mumbai
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 max-w-3xl font-light">
            Navigate the property market with India&apos;s trusted consultants. Commercial leasing, residential investments, and strategic property management.
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6">
          {[
            { icon: Award, title: '10+ Years', subtitle: 'Industry Experience' },
            { icon: Home, title: '500+ Projects', subtitle: 'Successfully Delivered' },
            { icon: MapPin, title: 'All Locations', subtitle: 'Thane • Navi Mumbai • Panvel' }
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={idx}
                className="flex items-start gap-3 bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20 group hover:bg-white/20 transition-colors duration-200"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <Icon className="w-5 h-5 text-secondary flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-white/70">{item.subtitle}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex-1 sm:flex-none"
          >
            <Link href="/services" className="px-8 py-4 bg-secondary text-primary rounded-lg font-semibold hover:bg-secondary/90 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group">
              View Services <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}><ArrowRight className="w-4 h-4" /></motion.div>
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex-1 sm:flex-none"
          >
            <Link href="/contact" className="px-8 py-4 bg-white/15 backdrop-blur-md border-2 border-white/40 text-white rounded-lg font-semibold hover:bg-white/25 hover:border-white/60 transition-all duration-200 flex items-center justify-center text-center">
              Schedule Consultation
            </Link>
          </motion.div>
        </motion.div>

        {/* Additional Info */}
        <motion.div variants={itemVariants} className="pt-6 border-t border-white/20">
          <p className="text-sm text-white/60">Trusted by 1000+ investors • Award-winning consultancy • Premium property portfolio</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
