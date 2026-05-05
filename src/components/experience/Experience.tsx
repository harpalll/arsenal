"use client";

import { motion } from "framer-motion";
import { Section } from "../shared/Section";
import { AmongUsPanel } from "../shared/AmongUsPanel";
import { CrewmateSVG } from "../shared/CrewmateSVG";
import { EXPERIENCE } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export function Experience() {
  return (
    <Section id="experience" title="Discussion Log">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-2xl mx-auto space-y-4"
      >
        {/* System message */}
        <motion.div variants={fadeInUp} className="text-center">
          <span className="font-mono text-xs text-text-muted bg-space-navy/60 px-4 py-1.5 rounded-full border border-panel-border">
            Discussion started — Where has Harpalsinh been?
          </span>
        </motion.div>

        {EXPERIENCE.map((exp, i) => (
          <motion.div
            key={exp.company}
            variants={fadeInUp}
            className={`flex gap-4 ${i % 2 === 0 ? "" : "flex-row-reverse"}`}
          >
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div
                className="w-12 h-14 rounded-xl flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: exp.color + "20" }}
              >
                <CrewmateSVG size={36} color={exp.color} />
              </div>
            </div>

            {/* Chat bubble */}
            <AmongUsPanel
              className={`flex-1 ${i % 2 === 0 ? "" : "text-right"}`}
            >
              <div
                className={`flex items-center gap-2 mb-2 ${
                  i % 2 === 0 ? "" : "justify-end"
                }`}
              >
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-sm hover:underline underline-offset-4"
                  style={{ color: exp.color }}
                >
                  {exp.company}
                </a>
                <span className="font-mono text-[10px] text-text-muted">
                  {exp.period}
                </span>
              </div>
              <p className="font-display text-base text-text-primary">
                {exp.role}
              </p>
              <p className="font-mono text-xs text-text-muted mt-2 leading-relaxed">
                {exp.description}
              </p>
            </AmongUsPanel>
          </motion.div>
        ))}

        {/* Voting result */}
        <motion.div variants={fadeInUp} className="text-center pt-4">
          <span className="font-mono text-xs text-visor-cyan bg-space-navy/60 px-4 py-1.5 rounded-full border border-visor-cyan/30">
            Voting complete — Harpalsinh was not The Impostor.
          </span>
        </motion.div>
      </motion.div>
    </Section>
  );
}
