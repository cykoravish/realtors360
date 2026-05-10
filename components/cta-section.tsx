'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Clock, CheckCircle2, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function CTASection() {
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
    <section id="contact" className="w-full py-16 bg-muted/30 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Left - Text Content with Benefits */}
          <motion.div variants={itemVariants} className="space-y-8 flex flex-col justify-center">
            <div className="space-y-3">
              <p className="text-sm font-medium text-secondary uppercase tracking-wide">Get in Touch</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
                Ready to Transform Your Real Estate Strategy?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our expert team is ready to discuss your property needs and craft the perfect solution.
              </p>
            </div>

            {/* Quick Stats */}
            <motion.div className="space-y-2" variants={containerVariants}>
              <motion.div
                variants={itemVariants}
                className="flex gap-3 items-start group p-3 rounded-lg hover:bg-primary/5 transition-colors"
                whileHover={{ x: 5 }}
              >
                <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                  <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
                </motion.div>
                <div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Quick Response</p>
                  <p className="text-sm text-muted-foreground">We respond within 2 hours</p>
                </div>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex gap-3 items-start group p-3 rounded-lg hover:bg-primary/5 transition-colors"
                whileHover={{ x: 5 }}
              >
                <motion.div whileHover={{ scale: 1.2, rotate: 15 }} transition={{ duration: 0.2 }}>
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
                </motion.div>
                <div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Free Consultation</p>
                  <p className="text-sm text-muted-foreground">No obligation assessment</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Info */}
            <motion.div className="space-y-3 pt-3 border-t border-border" variants={containerVariants}>
              <motion.div
                variants={itemVariants}
                className="flex gap-3 items-start group p-3 rounded-lg hover:bg-primary/5 transition-colors"
                whileHover={{ x: 5 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <Phone className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
                </motion.div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">Call Us</h3>
                  <a href="tel:+919004155545" className="text-secondary hover:text-secondary/80 font-medium text-sm group-hover:text-primary transition-colors">
                    +91 9004155545
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex gap-3 items-start group p-3 rounded-lg hover:bg-primary/5 transition-colors"
                whileHover={{ x: 5 }}
              >
                <motion.div
                  className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <Mail className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
                </motion.div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">Email Us</h3>
                  <a href="mailto:info@realtors360.in" className="text-secondary hover:text-secondary/80 font-medium text-sm group-hover:text-primary transition-colors">
                    info@realtors360.in
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right - CTA Button & Link */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6 justify-center">
            <motion.div
              className="p-6 rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 border border-border group"
              whileHover={{ scale: 1.02, borderColor: 'hsl(var(--primary))' }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">Ready to Get Started?</h3>
              <p className="text-muted-foreground mb-6">Schedule a consultation with our expert team to discuss your real estate needs.</p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg">
                  Schedule Consultation
                  <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="p-6 bg-card border border-border rounded-lg group hover:border-primary/50 transition-all"
              whileHover={{ y: -4, boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex gap-3 items-start">
                <motion.div
                  className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5 group-hover:text-primary transition-colors"
                  whileHover={{ rotate: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapPin className="w-5 h-5" />
                </motion.div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">Service Areas</h4>
                  <p className="text-sm text-muted-foreground">Serving Greater Mumbai, Thane, Navi Mumbai & Panvel</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
