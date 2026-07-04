"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <>
      {/* CTA Section */}
      <section id="contact" className="relative py-28 bg-cream">
        <div className="mx-auto max-w-6xl px-6" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] bg-main-green px-8 py-16 md:px-16 md:py-20 text-center"
          >
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-white/60 font-bold mb-4">
              Get Started
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-white leading-[1.15]">
              Ready to make your supply chain bulletproof?
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-white/80 text-lg leading-relaxed">
              Schedule a private demo to see how Panora can deliver full EUDR
              compliance for your commodity trading operations within 90 days.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:hello@panora.farm"
                className="group flex items-center gap-2 bg-white text-main-green font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:bg-beige"
              >
                <Mail size={18} />
                Request Enterprise Demo
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="https://app.panora.farm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300"
              >
                <Send size={16} />
                Launch Console
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-beige rounded-t-[2.5rem]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="h-9 w-9 rounded-full bg-main-green flex items-center justify-center">
                  <span className="text-cream font-bold text-sm">P</span>
                </div>
                <span className="text-lg font-bold text-main-green">
                  Panora
                </span>
              </div>
              <p className="text-sm text-text-body leading-relaxed">
                First-mile traceability and EUDR compliance infrastructure for
                global commodity supply chains.
              </p>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-sm font-bold text-main-green mb-4 uppercase tracking-wider">
                Platform
              </h4>
              <ul className="space-y-2.5">
                {[
                  {
                    label: "Enterprise Console",
                    href: "https://app.panora.farm",
                  },
                  {
                    label: "Field Agent App",
                    href: "https://field.panora.farm",
                  },
                  { label: "API Documentation", href: "#" },
                  { label: "Status Page", href: "#" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-body hover:text-main-green transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-sm font-bold text-main-green mb-4 uppercase tracking-wider">
                Resources
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "EUDR Compliance Guide", href: "#" },
                  { label: "Whitepaper", href: "#" },
                  { label: "Case Studies", href: "#" },
                  { label: "Blog", href: "#" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-body hover:text-main-green transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-bold text-main-green mb-4 uppercase tracking-wider">
                Contact
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="mailto:hello@panora.farm"
                    className="text-sm text-text-body hover:text-main-green transition-colors"
                  >
                    hello@panora.farm
                  </a>
                </li>
                <li>
                  <span className="text-sm text-text-body">
                    Jakarta, Indonesia
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-main-green/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-muted">
              &copy; {new Date().getFullYear()} Panora. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-xs text-text-muted hover:text-main-green transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs text-text-muted hover:text-main-green transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
