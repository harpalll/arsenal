"use client";

import { motion } from "framer-motion";
import { CrewmateSVG } from "../shared/CrewmateSVG";
import { SITE } from "@/lib/constants";
import { fadeInUp } from "@/lib/animations";

export function Footer() {
  return (
    <footer className="relative w-full py-16 overflow-hidden">
      {/* Ejection scene */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col items-center gap-6"
      >
        <motion.div
          animate={{ x: [0, 800], rotate: [0, 360], opacity: [1, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
        >
          <CrewmateSVG size={48} />
        </motion.div>

        <p className="font-display text-lg text-text-primary text-center px-6">
          <span className="text-visor-cyan">{SITE.title}</span> was not The
          Impostor.
        </p>
        <p className="font-mono text-xs text-text-muted">
          0 Impostors remain.
        </p>

        <div className="flex gap-6 mt-4">
          {Object.entries(SITE.socials).map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-text-muted hover:text-visor-cyan transition-colors duration-200 capitalize"
            >
              {key}
            </a>
          ))}
        </div>

        <p className="font-mono text-[10px] text-text-muted/50 mt-8">
          Built with Next.js, TypeScript, Tailwind & Framer Motion
        </p>
      </motion.div>
    </footer>
  );
}
