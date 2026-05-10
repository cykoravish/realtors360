'use client'

import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    quickLinks: [
      { label: 'Home', href: '#home' },
      { label: 'About Us', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Contact', href: '#contact' },
    ],
    services: [
      { label: 'Residential Leasing & Selling', href: '/properties/residential' },
      { label: 'Commercial Leasing & Sales', href: '/properties/commercial' },
      { label: 'Property Consulting', href: '/services/consulting' },
      { label: 'Facility Management', href: '/services/facility' },
    ],
    locations: [
      { label: 'Mumbai Properties', href: '/locations/mumbai' },
      { label: 'Thane Real Estate', href: '/locations/thane' },
      { label: 'Navi Mumbai Properties', href: '/locations/navi-mumbai' },
      { label: 'Panvel Real Estate', href: '/locations/panvel' },
    ],
    social: [
      { icon: Facebook, href: '#', label: 'Facebook' },
      { icon: Instagram, href: '#', label: 'Instagram' },
      { icon: Linkedin, href: '#', label: 'LinkedIn' },
      { icon: Mail, href: 'mailto:info@realtors360.in', label: 'Email' },
    ],
  }

  return (
    <footer className="w-full bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-5 gap-8">
          {/* Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-primary font-bold text-sm">R</span>
              </div>
              <span className="font-serif text-xl font-bold">Realtors360</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Premium real estate consulting serving the Mumbai metropolitan region with award-winning expertise.
            </p>
            <div className="pt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:+919004155545" className="hover:text-secondary transition-colors">
                  +91 9004155545
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-secondary" />
                <a href="mailto:info@realtors360.in" className="hover:text-secondary transition-colors">
                  info@realtors360.in
                </a>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                <p>Silver Arch, Gupta Estate,<br/>Mumbai, Maharashtra</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations - SEO Focus */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Our Locations</h3>
            <ul className="space-y-2">
              {footerLinks.locations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">Connect With Us</h3>
            <div className="flex gap-3">
              {footerLinks.social.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center hover:bg-secondary/90 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                )
              })}
            </div>
            {/* <div className="pt-4">
              <p className="text-sm text-primary-foreground/80 mb-2">Subscribe for updates</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-primary-foreground/10 border border-primary-foreground/30 rounded text-sm text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-secondary text-primary rounded text-sm font-medium hover:bg-secondary/90 transition-colors"
                >
                  Join
                </button>
              </form>
            </div> */}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20" />

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-primary-foreground/70">
            © {currentYear} Realtors360. All rights reserved. Premium Real Estate Consulting for Mumbai Metropolitan Region.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-primary-foreground/70 hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-primary-foreground/70 hover:text-secondary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
