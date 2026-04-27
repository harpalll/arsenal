"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "../shared/Section";
import { AmongUsPanel } from "../shared/AmongUsPanel";
import { PROJECTS } from "@/lib/constants";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";
import type { Project } from "@/lib/constants";

const ROOM_COLORS: Record<string, string> = {
  Reactor: "#C51111",
  Electrical: "#F7E659",
  Navigation: "#47FFFC",
  Admin: "#D5B77C",
};

function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  const roomColor = ROOM_COLORS[project.room] || "#47FFFC";

  return (
    <motion.div variants={fadeInUp}>
      <AmongUsPanel
        className="cursor-pointer group h-full hover:border-visor-cyan/60 transition-colors duration-200"
      >
        <button onClick={onClick} className="text-left w-full">
          {/* Room label */}
          <div className="flex items-center justify-between mb-3">
            <span
              className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full border"
              style={{ color: roomColor, borderColor: roomColor }}
            >
              {project.room}
            </span>
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: roomColor }}
            />
          </div>

          <h3 className="font-display text-xl text-text-primary group-hover:text-visor-cyan transition-colors duration-200">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-text-muted mt-2 leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] text-text-muted bg-space-dark px-2 py-0.5 rounded"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="font-mono text-[10px] text-text-muted bg-space-dark px-2 py-0.5 rounded">
                +{project.tech.length - 4}
              </span>
            )}
          </div>
        </button>
      </AmongUsPanel>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const roomColor = ROOM_COLORS[project.room] || "#47FFFC";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-space-dark/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto"
      >
        <AmongUsPanel variant="cyan" className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 font-display text-lg text-text-muted hover:text-impostor-red transition-colors duration-200"
            aria-label="Close project details"
          >
            ✕
          </button>

          <div className="flex items-center gap-3 mb-4">
            <span
              className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full border"
              style={{ color: roomColor, borderColor: roomColor }}
            >
              {project.room}
            </span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl text-text-primary">
            {project.title}
          </h3>
          <p className="font-mono text-sm text-visor-cyan mt-1">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-xs text-text-muted bg-space-dark px-3 py-1 rounded-full border border-panel-border"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {project.bullets.map((bullet, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-visor-cyan mt-0.5 flex-shrink-0">▸</span>
                <p className="font-mono text-sm text-text-muted leading-relaxed">
                  {bullet}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-4 mt-8">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-visor-cyan hover:underline underline-offset-4"
            >
              GitHub →
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-emergency-yellow hover:underline underline-offset-4"
              >
                Live Demo →
              </a>
            )}
          </div>
        </AmongUsPanel>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="projects" title="Ship Rooms">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid sm:grid-cols-2 gap-6"
      >
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onClick={() => setSelected(project)}
          />
        ))}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
