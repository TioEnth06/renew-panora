"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Plug, Fingerprint, Lock, Timer, DollarSign } from "lucide-react";

const techFeatures = [
  {
    icon: Timer,
    title: "Sub-Second Finality",
    description:
      "Powered by Solana's high-performance network for instant data processing under 400ms. Every transaction is final, irreversible, and independently verifiable.",
    metric: "<400ms",
    metricLabel: "Transaction Finality",
  },
  {
    icon: DollarSign,
    title: "Micro-Cost at Scale",
    description:
      "Transaction costs under $0.001 per entry make it economically viable to record every single event across thousands of smallholder farms — no aggregation, no sampling.",
    metric: "<$0.001",
    metricLabel: "Per Transaction",
  },
  {
    icon: Plug,
    title: "Frictionless Integration",
    description:
      "REST APIs and Webhooks ensure seamless compatibility with existing ERP/SAP systems. No infrastructure overhaul required — Panora plugs into your current stack.",
    metric: "REST + Webhooks",
    metricLabel: "Integration Protocol",
  },
  {
    icon: Fingerprint,
    title: "Zero-Friction Authentication",
    description:
      "Web3Auth enables field staff to log in with Email or Google — no crypto wallets, no seed phrases, no training overhead. Enterprise SSO for headquarters teams.",
    metric: "Email / SSO",
    metricLabel: "Auth Method",
  },
  {
    icon: Lock,
    title: "Digital Product Passport",
    description:
      "Each commodity batch is minted as a compressed NFT (cNFT), permanently encoding GPS coordinates, environmental certifications, and transaction history — tamper-proof by design.",
    metric: "cNFT",
    metricLabel: "Passport Format",
  },
  {
    icon: Zap,
    title: "Enterprise-Grade Uptime",
    description:
      "Multi-region cloud infrastructure with 99.9% uptime SLA. Edge-optimized for field operations in low-connectivity environments across Southeast Asia and Africa.",
    metric: "99.9%",
    metricLabel: "Uptime SLA",
  },
];

export default function EnterpriseSecurity() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="technology" className="relative py-28 bg-cream">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-olive font-bold mb-4">
            Technology
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-heading leading-[1.15]">
            Enterprise-grade security. Zero blockchain complexity.
          </h2>
          <p className="mt-6 text-text-body text-lg leading-relaxed">
            We harness the performance of Web3 infrastructure while keeping the
            experience as simple as any SaaS platform your team already uses.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techFeatures.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl bg-beige p-7 transition-all duration-500 hover:bg-beige-dark"
            >
              <div className="mb-5 inline-flex items-center justify-center h-11 w-11 rounded-full bg-olive/15 text-main-green">
                <feat.icon size={20} />
              </div>

              <h3 className="text-base font-semibold text-main-green mb-2">
                {feat.title}
              </h3>

              <p className="text-sm text-text-body leading-relaxed mb-6">
                {feat.description}
              </p>

              <div className="pt-4 border-t border-main-green/10">
                <div className="text-xl font-semibold font-mono text-heading">
                  {feat.metric}
                </div>
                <div className="text-[11px] text-text-muted uppercase tracking-wider mt-0.5 font-semibold">
                  {feat.metricLabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Silent Web3 callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 rounded-2xl bg-main-green p-10 md:p-14 text-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-white/60 font-bold mb-4">
            The &ldquo;Silent Web3&rdquo; Approach
          </p>
          <p className="text-white/90 text-lg max-w-3xl mx-auto leading-relaxed font-medium">
            Your team never sees a wallet address or signs a blockchain
            transaction. Panora abstracts all on-chain operations behind
            familiar enterprise interfaces — your IT team gets immutability and
            your operations team gets simplicity. The best technology is the
            one nobody has to think about.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
