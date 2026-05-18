"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-out ${
          scrolled ? "glass-nav py-4" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 max-w-[1440px] flex items-center justify-between">
          <Link
            href="/"
            className="font-cormorant font-semibold text-[22px] text-accent tracking-[0.08em] z-50 relative"
          >
            Aaryan Soni
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-inter text-[13px] tracking-[0.12em] uppercase transition-colors duration-200 ${
                  pathname.startsWith(link.href) ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Link
              href="/contact"
              className="border border-accent text-accent px-[24px] py-[10px] font-inter font-medium text-[12px] tracking-[0.1em] hover:bg-accent hover:text-[#080808] transition-all duration-250 ease-out"
            >
              START A PROJECT →
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden z-50 relative flex flex-col gap-[6px] w-[24px] items-end"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <div className="relative w-full h-[24px] flex items-center justify-center">
                <span className="absolute w-[24px] h-[2px] bg-accent rotate-45 transition-transform" />
                <span className="absolute w-[24px] h-[2px] bg-accent -rotate-45 transition-transform" />
              </div>
            ) : (
              <>
                <span className="w-full h-[2px] bg-accent block" />
                <span className="w-[18px] h-[2px] bg-accent block" />
                <span className="w-full h-[2px] bg-accent block" />
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#080808] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-cormorant text-[48px] text-primary hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="mt-8"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-accent text-accent px-[24px] py-[12px] font-inter font-medium text-[12px] tracking-[0.1em] uppercase block"
                >
                  Start a Project
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
