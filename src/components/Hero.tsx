"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden rounded-b-[2.5rem]">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Fallback tone behind video */}
        <div className="absolute inset-0 -z-10 bg-moss" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-40 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-white uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-glow" />
            EUDR-Ready Infrastructure
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.1] tracking-tight text-white"
        >
          First-Mile Traceability and EUDR Compliance for Global Commodity
          Supply Chains.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white/85"
        >
          Panora bridges the gap between smallholder farmers and global trading
          houses through immutable digital product passports, ensuring
          bulletproof compliance and capital safety.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <a
            href="#contact"
            className="group flex items-center gap-2 bg-olive hover:bg-green-mid text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300"
          >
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
            className="flex items-center gap-2 bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-300"
          >
            <Play size={16} />
            Launch Console
          </a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-semibold">
            Built on enterprise-grade infrastructure
          </span>
          <div className="flex items-center gap-6 text-white/70 text-sm font-medium">
            <span>Solana</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>AWS</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Web3Auth</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
