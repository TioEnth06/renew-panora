"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Why Panora", href: "#compliance" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Technology", href: "#technology" },
  { label: "Traction", href: "#traction" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = !scrolled && !mobileOpen;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "nav-solid py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-main-green flex items-center justify-center">
              <span className="text-cream font-bold text-sm">P</span>
            </div>
            <span
              className={`text-lg font-bold tracking-tight transition-colors ${
                onDark ? "text-white" : "text-main-green"
              }`}
            >
              Panora
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  onDark
                    ? "text-white/80 hover:text-white"
                    : "text-text-body hover:text-main-green"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className={`text-sm font-medium px-5 py-2.5 rounded-full border transition-all duration-200 ${
                onDark
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-main-green/25 text-main-green hover:bg-main-green/5"
              }`}
            >
              Request Demo
            </a>
            <a
              href="https://app.panora.farm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold bg-olive hover:bg-green-mid text-white px-6 py-2.5 rounded-full transition-all duration-200"
            >
              Launch Console
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 transition-colors ${
              onDark ? "text-white" : "text-main-green"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream pt-24"
          >
            <nav className="flex flex-col items-center gap-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-text-body hover:text-main-green transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col items-center gap-4 pt-4">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="font-medium border border-main-green/25 text-main-green px-6 py-3 rounded-full"
                >
                  Request Demo
                </a>
                <a
                  href="https://app.panora.farm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold bg-olive text-white px-6 py-3 rounded-full"
                >
                  Launch Console
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
