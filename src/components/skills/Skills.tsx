"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Section } from "../shared/Section";
import { AmongUsPanel } from "../shared/AmongUsPanel";
import { SKILLS } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const SKILL_META: Record<string, { icon: string; color: string }> = {
  languages: { icon: "📡", color: "text-impostor-red" },
  backend: { icon: "⚡", color: "text-visor-cyan" },
  databases: { icon: "💾", color: "text-emergency-yellow" },
  frontend: { icon: "🖥️", color: "text-panel-beige" },
  tools: { icon: "🔧", color: "text-text-muted" },
};

function TaskProgress({ label, delay }: { label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="flex items-center gap-3">
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ type: "spring", stiffness: 400, damping: 15, delay }}
        className="w-5 h-5 rounded border-2 border-visor-cyan flex items-center justify-center flex-shrink-0"
      >
        <motion.svg
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ delay: delay + 0.2, duration: 0.3 }}
          viewBox="0 0 14 14"
          className="w-3 h-3"
        >
          <motion.path
            d="M2 7l3.5 3.5L12 4"
            fill="none"
            stroke="#47FFFC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>
      <span className="font-mono text-sm text-text-primary">{label}</span>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Task List">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {Object.entries(SKILLS).map(([category, items]) => {
          const meta = SKILL_META[category];
          return (
            <motion.div key={category} variants={fadeInUp}>
              <AmongUsPanel className="h-full">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">{meta.icon}</span>
                  <h3
                    className={`font-display text-lg uppercase tracking-wide ${meta.color}`}
                  >
                    {category}
                  </h3>
                </div>
                <div className="space-y-3">
                  {items.map((skill, i) => (
                    <TaskProgress
                      key={skill}
                      label={skill}
                      delay={i * 0.08}
                    />
                  ))}
                </div>
                {/* Task completion bar */}
                <div className="mt-4 h-2 rounded-full bg-space-dark overflow-hidden">
                  <TaskBar count={items.length} />
                </div>
                <p className="font-mono text-xs text-text-muted mt-2 text-right">
                  {items.length}/{items.length} completed
                </p>
              </AmongUsPanel>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}

function TaskBar({ count }: { count: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ width: "0%" }}
      animate={inView ? { width: "100%" } : {}}
      transition={{ duration: 0.8, delay: count * 0.08 + 0.3, ease: "easeOut" }}
      className="h-full rounded-full bg-visor-cyan"
    />
  );
}
