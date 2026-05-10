"use client";

import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Rahul Garg",
    company: "Garg Enterprises",
    role: "Property Investor",
    content:
      "Realtors360 transformed our property investment strategy. Their market insights and portfolio guidance resulted in a 40% ROI increase within 2 years.",
    initials: "RG",
    rating: 5,
  },
  {
    id: 2,
    name: "Neha Bajaj",
    company: "Bajaj Group",
    role: "Corporate Head",
    content:
      "Managing corporate relocations became seamless with Realtors360. Their efficient handling of 50+ relocations demonstrated exceptional professionalism.",
    initials: "NB",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Sharma",
    company: "Sharma Developers",
    role: "Commercial Developer",
    content:
      "Partnership with Realtors360 for our Thane project delivered outstanding results. Their leasing expertise was invaluable.",
    initials: "AS",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="testimonials" className="w-full py-16 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center space-y-3 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p
            variants={itemVariants}
            className="text-sm font-medium text-secondary uppercase tracking-wide"
          >
            Client Success
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl font-bold text-foreground"
          >
            Trusted by Mumbai&apos;s Leading Companies
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Real stories from investors, businesses, and homebuyers
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-5 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={itemVariants} whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} transition={{ duration: 0.2 }}>
              <Card className="relative p-6 bg-card border border-border group hover:border-primary/50 transition-all duration-300 flex flex-col h-full overflow-hidden">
                <div className="cursor-default">
                  {/* Gradient background on hover */}
                  <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Rating */}
                    <motion.div
                      className="flex gap-1 mb-3"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: i * 0.05 + 0.2 }}
                          viewport={{ once: true }}
                        >
                          <Star className="w-4 h-4 fill-secondary text-secondary" />
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* Quote Icon */}
                    <motion.div
                      className="mb-3 text-secondary/30 group-hover:text-primary/30 transition-colors"
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Quote className="w-6 h-6" />
                    </motion.div>

                    {/* Content */}
                    <p className="text-foreground mb-6 leading-relaxed flex-grow text-sm group-hover:text-foreground/90 transition-colors">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    {/* Author */}
                    <motion.div
                      className="flex items-start gap-3 pt-4 border-t border-border group-hover:border-primary/20 transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Avatar className="h-10 w-10 bg-secondary/10 border border-secondary/20 flex-shrink-0 group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors">
                       <AvatarFallback className="bg-secondary text-white font-semibold text-xs group-hover:bg-primary group-hover:text-secondary transition-colors text-secondary">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                          {testimonial.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {testimonial.company}
                        </div>
                        <div className="text-xs text-secondary font-medium group-hover:text-primary transition-colors">
                          {testimonial.role}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Social Proof */}
        <motion.div
          className="pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {[
              { value: "1000+", label: "Happy Clients" },
              { value: "500+", label: "Projects Delivered" },
              { value: "4.9/5", label: "Rating" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={statVariants}
                className="group p-4 rounded-lg hover:bg-muted/50 transition-colors"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="text-3xl font-serif font-bold text-secondary group-hover:text-primary transition-colors flex items-center justify-center gap-2"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {stat.value}
                  {idx === 0 && <Zap className="w-5 h-5 text-primary" />}
                </motion.div>
                <p className="text-xs text-muted-foreground mt-2 group-hover:text-foreground transition-colors">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
