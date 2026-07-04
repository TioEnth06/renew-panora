"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, LayoutDashboard, Truck, ArrowUpRight } from "lucide-react";

const nodes = [
  {
    icon: MapPin,
    label: "Field Agent Network",
    domain: "field.panora.farm",
    features: [
      "Polygonal land mapping with sub-meter GPS accuracy",
      "Farmer KYC verification with biometric enrollment",
      "Encrypted data capture at point-zero of production",
      "Offline-first architecture for remote field conditions",
    ],
    description:
      "The frontline application that transforms field agents into verifiable data collectors. Every harvest origin, farmer identity, and land boundary is captured with cryptographic integrity before it ever leaves the field.",
  },
  {
    icon: LayoutDashboard,
    label: "Enterprise Console",
    domain: "app.panora.farm",
    features: [
      "Real-time supply chain visibility dashboard",
      "EUDR compliance document management",
      "Batch tracking with full provenance history",
      "Automated reporting and export for auditors",
    ],
    description:
      "The command center for corporate headquarters. Supply chain managers monitor every commodity batch in real-time, access compliance documentation instantly, and generate audit-ready reports with a single click.",
  },
  {
    icon: Truck,
    label: "Logistical Nodes",
    domain: "Warehouse & Transport",
    features: [
      "IoT sensor integration for warehouse conditions",
      "QR-based check-in/check-out at collection points",
      "GPS fleet tracking for transport verification",
      "Chain-of-custody validation at every handoff",
    ],
    description:
      "The connective tissue between farm and port. Sensor-equipped warehouses and GPS-tracked transport vehicles ensure that every commodity movement is recorded, verified, and linked to its digital product passport.",
  },
];

export default function InfrastructureNodes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="infrastructure" className="relative py-28 bg-beige rounded-[2.5rem] mx-3 sm:mx-6">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-olive font-bold mb-4">
            Our Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-heading leading-[1.15]">
            Three nodes. One unbreakable chain.
          </h2>
          <p className="mt-6 text-text-body text-lg leading-relaxed">
            From the farmer&apos;s field to the corporate boardroom, every data
            point flows through purpose-built infrastructure designed for
            commodity supply chains.
          </p>
        </motion.div>

        <div className="space-y-6">
          {nodes.map((node, i) => (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl bg-cream overflow-hidden"
            >
              <div className="grid md:grid-cols-[1fr,1.2fr] gap-0">
                {/* Left */}
                <div className="p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="h-12 w-12 rounded-full bg-olive/15 flex items-center justify-center shrink-0 text-main-green">
                        <node.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-main-green">
                          {node.label}
                        </h3>
                        <span className="text-sm text-text-muted font-mono">
                          {node.domain}
                        </span>
                      </div>
                    </div>
                    <p className="text-text-body text-sm leading-relaxed">
                      {node.description}
                    </p>
                  </div>

                  {node.domain.includes(".") && (
                    <a
                      href={`https://${node.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm text-olive hover:text-main-green transition-colors font-semibold"
                    >
                      Open {node.label}
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                {/* Right — feature list */}
                <div className="border-t md:border-t-0 md:border-l border-main-green/8 bg-beige/50 p-8 md:p-10">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-bold">
                    Core Capabilities
                  </span>
                  <ul className="mt-5 space-y-4">
                    {node.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-olive shrink-0" />
                        <span className="text-sm text-text-body leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
