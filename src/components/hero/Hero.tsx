"use client";

import { motion } from "framer-motion";
import { Starfield } from "./Starfield";
import { CrewmateSVG } from "../shared/CrewmateSVG";
import { EmergencyButton } from "../shared/EmergencyButton";
import { SITE, NAV_ITEMS } from "@/lib/constants";
import { slideInLeft, slideInRight, fadeIn } from "@/lib/animations";

export function Hero() {
  return (
    <header className="relative min-h-screen flex flex-col overflow-hidden">
      <Starfield />

      {/* Nav */}
      <motion.nav
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
      >
        <span className="font-display text-xl text-visor-cyan uppercase tracking-wider">
          Arsenal
        </span>
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-sm text-text-muted hover:text-visor-cyan transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>
      </motion.nav>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20 max-w-6xl w-full">
          {/* Text */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="flex-1 text-center md:text-left"
          >
            {/* Lobby status */}
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border-2 border-panel-border bg-space-navy/60">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                Online — Looking for game
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-tight">
              {SITE.title}
            </h1>
            <p className="font-display text-xl md:text-2xl text-visor-cyan mt-3">
              {SITE.role}
            </p>
            <p className="font-mono text-sm text-text-muted mt-6 max-w-lg leading-relaxed">
              {SITE.summary}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
              <EmergencyButton
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Emergency Meeting
              </EmergencyButton>
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-text-muted hover:text-visor-cyan transition-colors duration-200 underline underline-offset-4"
              >
                View GitHub →
              </a>
            </div>
          </motion.div>

          {/* Crewmate */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="flex-shrink-0"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <CrewmateSVG size={160} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-panel-border flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-visor-cyan" />
        </motion.div>
      </motion.div>
    </header>
  );
}
