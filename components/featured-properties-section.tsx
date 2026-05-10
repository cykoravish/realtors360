'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, BedDouble, Ruler, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const properties = [
  {
    id: 1,
    name: 'Luxury Apartment - Bandra, Mumbai',
    location: 'Bandra, Mumbai',
    price: '₹5.5 Cr',
    type: 'Residential',
    beds: 4,
    area: '4,200 sq ft',
    image: '/property-residential.jpg',
    featured: true
  },
  {
    id: 2,
    name: 'Premium Office Space - Thane',
    location: 'Thane, Maharashtra',
    price: '₹2.8 Cr',
    type: 'Commercial',
    beds: null,
    area: '8,500 sq ft',
    image: '/property-commercial.jpg',
    featured: true
  },
  {
    id: 3,
    name: 'Residential Complex - Navi Mumbai',
    location: 'Navi Mumbai, Maharashtra',
    price: '₹3.2 Cr',
    type: 'Residential',
    beds: 3,
    area: '3,500 sq ft',
    image: '/property-residential.jpg',
    featured: false
  }
]

export function FeaturedPropertiesSection() {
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
    <section className="py-16 px-4 bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          className="space-y-3 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p variants={itemVariants} className="text-sm font-medium text-secondary uppercase tracking-wide">Premium Portfolio</motion.p>
          <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
            Featured Properties
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore premium properties across the Mumbai metropolitan region
          </motion.p>
        </motion.div>

        {/* Properties Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {properties.map((property, idx) => (
            <motion.div
              key={property.id}
              variants={itemVariants}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col"
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              transition={{ duration: 0.2 }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-muted">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="object-cover"
                  />
                </motion.div>
                {property.featured && (
                  <motion.div
                    className="absolute top-3 right-3 px-2 py-1 bg-secondary text-primary rounded-full text-xs font-semibold"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 + 0.3 }}
                  >
                    Featured
                  </motion.div>
                )}
                <motion.div
                  className="absolute top-3 left-3 px-2 py-1 bg-primary/90 text-primary-foreground rounded-full text-xs font-medium"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 + 0.2 }}
                >
                  {property.type}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {property.name}
                </h3>

                <motion.div
                  className="flex items-center gap-2 text-sm text-muted-foreground mb-3"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span>{property.location}</span>
                </motion.div>

                {/* Price */}
                <motion.div
                  className="mb-3 flex items-baseline gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <span className="font-serif text-2xl font-bold text-primary">{property.price}</span>
                </motion.div>

                {/* Details */}
                <div className="space-y-2 py-3 border-t border-border mt-auto">
                  {property.beds && (
                    <motion.div
                      className="flex items-center gap-3 text-sm"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <BedDouble className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-muted-foreground">{property.beds} Bedrooms</span>
                    </motion.div>
                  )}
                  <motion.div
                    className="flex items-center gap-3 text-sm"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Ruler className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-muted-foreground">{property.area}</span>
                  </motion.div>
                </div>

                {/* CTA */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-3"
                >
                  <Link href="/contact" className="block w-full px-4 py-2 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors text-center text-sm group/btn">
                    <motion.div animate={{ x: [0, 3, 0] }} transition={{ duration: 2, repeat: Infinity }} className="inline">Learn More</motion.div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center pt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/services" className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg group">
              <div className="flex items-center gap-2">
                Explore All Services
                <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
