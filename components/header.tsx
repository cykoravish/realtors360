"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/brokerage", label: "Brokerage" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => pathname === href;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mobileMenuVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2, ease: "easeIn" as const },
    },
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 shadow-sm ${
          isScrolled
            ? "bg-white border-b border-gray-200"
            : "bg-white border-b border-gray-100"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 flex-shrink-0 group"
            >
              <motion.div
                className="flex items-center justify-center"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Image
                  src="/logo.png"
                  alt="Realtors360 Logo"
                  width={75}
                  height={75}
                  className="object-contain"
                  priority
                />
              </motion.div>

              <span className="font-serif text-xl font-bold text-foreground inline">
                Realtors360
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 flex-1 justify-center">
              {navLinks.map((link, idx) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative inline-block px-4 py-2 text-sm lg:text-base rounded-full transition-all duration-200 whitespace-nowrap ${
                      isActive(link.href)
                        ? "text-primary font-semibold bg-primary/10"
                        : "text-gray-500 font-medium hover:text-primary hover:bg-gray-100"
                    }`}
                  >
                    {isActive(link.href) && (
                      <motion.div
                        className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                        layoutId="navbar-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}
                    {link.label}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Right side - Phone + CTA Button */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Phone CTA - Hidden on mobile */}
              <motion.a
                href="tel:+919004155545"
                className="hidden lg:flex items-center gap-2 px-4 py-2 text-base font-medium text-secondary hover:text-secondary/80 transition-colors group"
                title="Call us for immediate assistance"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  whileHover={{ rotate: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <Phone className="w-5 h-5" />
                </motion.div>
                <span className="hidden lg:inline">+91 9004155545</span>
              </motion.a>

              {/* Primary CTA Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="hidden lg:block"
              >
                <Link
                  href="/contact"
                  className="inline-flex px-4 py-2 lg:px-6 lg:py-2.5 bg-primary text-primary-foreground rounded-lg text-sm lg:text-base font-semibold hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap"
                >
                  Consult Now
                </Link>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-foreground hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Toggle menu"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="relative w-6 h-6 flex flex-col justify-center items-center">
                  {/* Top line */}
                  <motion.span
                    className="absolute block h-0.5 w-6 bg-current rounded-full"
                    animate={
                      isMenuOpen
                        ? { rotate: 45, y: 0, top: "50%" }
                        : { rotate: 0, top: "30%" }
                    }
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ transformOrigin: "center" }}
                  />
                  {/* Middle line */}
                  <motion.span
                    className="absolute block h-0.5 bg-current rounded-full"
                    animate={
                      isMenuOpen
                        ? { width: 0, opacity: 0 }
                        : { width: 24, opacity: 1 }
                    }
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    style={{ top: "50%" }}
                  />
                  {/* Bottom line */}
                  <motion.span
                    className="absolute block h-0.5 w-6 bg-current rounded-full"
                    animate={
                      isMenuOpen
                        ? { rotate: -45, y: 0, top: "50%" }
                        : { rotate: 0, top: "70%" }
                    }
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ transformOrigin: "center" }}
                  />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-black/20 z-30 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-18 bottom-0 w-full max-w-sm bg-white shadow-xl z-30 lg:hidden"
            >
              <nav className="space-y-1 pt-4 pb-4 px-4 max-h-96 overflow-y-auto">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                        isActive(link.href)
                          ? "bg-primary/10 text-primary font-semibold border-l-4 border-primary"
                          : "text-gray-600 hover:text-primary hover:bg-gray-50"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile CTA Section */}
              <motion.div
                className="space-y-3 px-4 pt-4 pb-4 border-t border-gray-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
              >
                <a
                  href="tel:+919004155545"
                  className="block px-4 py-2.5 text-center text-base font-semibold text-secondary hover:text-secondary/80 transition-colors"
                >
                  📞 +91 9004155545
                </a>
                <Link
                  href="/contact"
                  className="block px-4 py-3 bg-primary text-primary-foreground rounded-lg text-base font-semibold hover:bg-primary/90 transition-colors text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Schedule Consultation
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
