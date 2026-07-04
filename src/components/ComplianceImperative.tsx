"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Eye, Landmark } from "lucide-react";

const imperatives = [
  {
    icon: ShieldCheck,
    tag: "EUDR Gatekeeping",
    title: "Immutable Geolocation Proof",
    description:
      "The EU Deforestation Regulation demands irrefutable evidence that commodities originate from non-deforested land. Panora captures GPS-tagged polygon coordinates at the point of harvest, encrypted and timestamped on-chain — creating audit trails that regulators cannot challenge.",
    stat: "100%",
    statLabel: "Geotag Coverage",
  },
  {
    icon: Eye,
    tag: "Eliminating the Black Box",
    title: "From Paper Trails to Digital Proof",
    description:
      "First-mile commodity data is the industry's weakest link — handwritten receipts, manual spreadsheets, and unverifiable claims. Panora digitizes every touchpoint from farm gate to warehouse, making every data point auditable, tamper-proof, and instantly retrievable.",
    stat: "0",
    statLabel: "Paper Documents",
  },
  {
    icon: Landmark,
    tag: "Capital Efficiency",
    title: "Milestone-Based Fund Protection",
    description:
      "Working capital deployed into remote supply chains is inherently risky. Panora's milestone-gated disbursement system locks funds until verified delivery events occur — protecting corporate balance sheets from field-level leakage and misallocation.",
    stat: "3×",
    statLabel: "Capital Visibility",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export default function ComplianceImperative() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="compliance" className="relative py-28 bg-cream">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-olive font-bold mb-4">
            The Compliance Imperative
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-heading leading-[1.15]">
            Why global corporates need Panora right now
          </h2>
          <p className="mt-6 text-text-body text-lg leading-relaxed">
            Regulatory deadlines are approaching. Supply chain opacity is no
            longer acceptable. The cost of non-compliance far exceeds the cost
            of transformation.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {imperatives.map((item, i) => (
            <motion.div
              key={item.tag}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              className="group relative rounded-2xl bg-beige p-8 transition-all duration-500 hover:bg-beige-dark"
            >
              <div className="mb-6 inline-flex items-center justify-center h-12 w-12 rounded-full bg-olive/15 text-main-green">
                <item.icon size={24} />
              </div>

              <span className="text-[11px] uppercase tracking-[0.15em] text-olive font-bold">
                {item.tag}
              </span>

              <h3 className="mt-3 text-xl font-semibold text-main-green leading-snug">
                {item.title}
              </h3>

              <p className="mt-4 text-text-body text-sm leading-relaxed">
                {item.description}
              </p>

              <div className="mt-8 pt-6 border-t border-main-green/10">
                <div className="text-4xl font-medium text-heading">
                  {item.stat}
                </div>
                <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-semibold">
                  {item.statLabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
