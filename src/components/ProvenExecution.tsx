"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Trophy, Calendar } from "lucide-react";

const milestones = [
  {
    phase: "Month 1",
    title: "Infrastructure Deployment",
    tasks: [
      "Field agent onboarding & training",
      "Polygonal mapping of target farms",
      "Farmer KYC enrollment (biometric + document)",
      "IoT sensor installation at collection points",
    ],
  },
  {
    phase: "Month 2",
    title: "Operational Integration",
    tasks: [
      "First commodity batches traced end-to-end",
      "Digital Product Passport minting (cNFT)",
      "Enterprise Console integration with HQ systems",
      "Real-time dashboard calibration & testing",
    ],
  },
  {
    phase: "Month 3",
    title: "Compliance Validation",
    tasks: [
      "Full EUDR compliance report generation",
      "Third-party audit readiness verification",
      "Milestone-based disbursement pilot run",
      "Scalability assessment & Phase 2 planning",
    ],
  },
];

const accolades = [
  {
    icon: Trophy,
    title: "Top 10 — SEABW Hackathon",
    subtitle: "Supported by AWS",
    detail: "Selected from 200+ global registrants",
  },
  {
    icon: Trophy,
    title: "4th Place — National Campus Hackathon",
    subtitle: "Superteam Indonesia",
    detail: "Indonesia's premier blockchain development competition",
  },
];

const stats = [
  { value: "200+", label: "Hackathon Competitors Outperformed" },
  { value: "3", label: "Months to Full Deployment" },
  { value: "100%", label: "EUDR Compliance Target" },
  { value: "24/7", label: "Real-Time Monitoring" },
];

export default function ProvenExecution() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="traction" className="relative py-28 bg-beige rounded-[2.5rem] mx-3 sm:mx-6">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-olive font-bold mb-4">
            Proven Execution
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-heading leading-[1.15]">
            Validated. Battle-tested. Ready to deploy.
          </h2>
          <p className="mt-6 text-text-body text-lg leading-relaxed">
            Panora is not a concept deck. It&apos;s operational infrastructure
            with a proven track record and a clear deployment roadmap.
          </p>
        </motion.div>

        {/* Stats — Farm Minerals style big numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-cream p-8 text-center"
            >
              <div className="text-4xl md:text-5xl font-medium text-heading">
                {stat.value}
              </div>
              <div className="text-xs text-text-muted mt-3 uppercase tracking-wider leading-tight font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Pilot Project */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl bg-cream overflow-hidden mb-10"
        >
          <div className="p-8 md:p-10 border-b border-main-green/8">
            <div className="flex items-start gap-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-olive/15 flex items-center justify-center shrink-0">
                <MapPin size={24} className="text-main-green" />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.15em] text-olive font-bold">
                  Flagship Pilot
                </span>
                <h3 className="text-2xl font-semibold text-main-green mt-1">
                  The Sumatra South Coffee Corridor
                </h3>
                <p className="text-text-body mt-1">
                  Pagar Alam, South Sumatra — 3-Month Deployment Blueprint
                </p>
              </div>
            </div>
            <p className="text-text-body text-sm leading-relaxed max-w-3xl mt-4">
              A purpose-built pilot program designed for enterprise commodity
              trading divisions. This corridor covers the complete coffee
              supply chain from smallholder farms through collection points to
              export warehouses, demonstrating full EUDR compliance capability
              at commercial scale.
            </p>
          </div>

          {/* Timeline */}
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-main-green/8">
            {milestones.map((m, i) => (
              <motion.div
                key={m.phase}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.1 }}
                className="p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-9 w-9 rounded-full bg-olive/15 text-main-green">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <span className="text-xs text-olive font-bold uppercase tracking-wider">
                      {m.phase}
                    </span>
                    <h4 className="text-sm font-semibold text-main-green">
                      {m.title}
                    </h4>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {m.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2.5">
                      <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-olive shrink-0" />
                      <span className="text-sm text-text-body leading-relaxed">
                        {task}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Accolades */}
        <div className="grid sm:grid-cols-2 gap-6">
          {accolades.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="rounded-2xl bg-cream p-8 transition-all duration-500 hover:bg-white"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-olive/15 flex items-center justify-center shrink-0">
                  <a.icon size={24} className="text-main-green" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-main-green">
                    {a.title}
                  </h3>
                  <p className="text-sm font-semibold text-olive mt-0.5">
                    {a.subtitle}
                  </p>
                  <p className="text-sm text-text-body mt-2">{a.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
