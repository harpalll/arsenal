"use client";

import { motion } from "framer-motion";
import { Section } from "../shared/Section";
import { AmongUsPanel } from "../shared/AmongUsPanel";
import { CrewmateSVG } from "../shared/CrewmateSVG";
import { SITE, EDUCATION } from "@/lib/constants";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";

const stats = [
  { label: "Impostor Wins", value: "0", note: "(not sus)" },
  { label: "Tasks Completed", value: "50+", note: "projects & features" },
  { label: "Crewmate Games", value: "8mo", note: "internship exp" },
  { label: "Maps Explored", value: "4+", note: "companies" },
];

export function About() {
  return (
    <Section id="about" title="Crewmate ID">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid md:grid-cols-[280px_1fr] gap-8"
      >
        {/* ID Card */}
        <motion.div variants={scaleIn}>
          <AmongUsPanel variant="cyan" className="flex flex-col items-center text-center">
            <div className="w-28 h-28 rounded-2xl bg-space-dark border-2 border-panel-border flex items-center justify-center mb-4">
              <CrewmateSVG size={72} />
            </div>
            <h3 className="font-display text-xl text-text-primary">
              {SITE.title}
            </h3>
            <p className="font-mono text-xs text-visor-cyan mt-1 uppercase tracking-wider">
              {SITE.role}
            </p>

            <div className="w-full h-px bg-panel-border my-4" />

            <div className="w-full space-y-3 text-left">
              {EDUCATION.map((edu) => (
                <div key={edu.institution}>
                  <p className="font-mono text-xs text-text-muted">{edu.period}</p>
                  <p className="font-display text-sm text-text-primary">
                    {edu.degree}
                  </p>
                  <p className="font-mono text-xs text-text-muted">
                    {edu.institution} — {edu.grade}
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-panel-border my-4" />

            <div className="flex gap-4">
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
          </AmongUsPanel>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp}>
              <AmongUsPanel className="text-center h-full flex flex-col justify-center">
                <p className="font-display text-3xl md:text-4xl text-visor-cyan">
                  {stat.value}
                </p>
                <p className="font-display text-sm text-text-primary mt-2 uppercase">
                  {stat.label}
                </p>
                <p className="font-mono text-xs text-text-muted mt-1">
                  {stat.note}
                </p>
              </AmongUsPanel>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
