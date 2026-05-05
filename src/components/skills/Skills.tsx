"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "../shared/Section";
import { SKILLS } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const CATEGORY_COLORS: Record<string, string> = {
  languages: "#E84545",
  backend: "#6EE7E7",
  databases: "#F0D264",
  frontend: "#C4A870",
  tools: "#7A849B",
};

const CATEGORY_LABELS: Record<string, string> = {
  languages: "Languages",
  backend: "Backend",
  databases: "Databases",
  frontend: "Frontend",
  tools: "Tools",
};

type WireProps = {
  skill: string;
  color: string;
  index: number;
  totalInCategory: number;
  connected: boolean;
  onConnect: () => void;
};

function Wire({ skill, color, index, totalInCategory, connected, onConnect }: WireProps) {
  const yOffset = (index / (totalInCategory - 1 || 1)) * 100;

  return (
    <motion.div
      variants={fadeInUp}
      className="flex items-center gap-3 group cursor-pointer"
      onClick={onConnect}
    >
      {/* Left port */}
      <div
        className="w-3 h-3 rounded-full border-2 flex-shrink-0 transition-all duration-300"
        style={{
          borderColor: color,
          backgroundColor: connected ? color : "transparent",
          boxShadow: connected ? `0 0 8px ${color}50` : "none",
        }}
      />

      {/* Wire line */}
      <div className="flex-1 h-[3px] rounded-full relative overflow-hidden">
        <div
          className="absolute inset-0 rounded-full transition-all duration-500"
          style={{
            backgroundColor: connected ? color : "#2E3548",
            boxShadow: connected ? `0 0 6px ${color}40` : "none",
          }}
        />
        {connected && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            className="absolute inset-0 w-1/4 rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            }}
          />
        )}
      </div>

      {/* Right port + label */}
      <div className="flex items-center gap-2">
        <div
          className="w-3 h-3 rounded-full border-2 flex-shrink-0 transition-all duration-300"
          style={{
            borderColor: color,
            backgroundColor: connected ? color : "transparent",
            boxShadow: connected ? `0 0 8px ${color}50` : "none",
          }}
        />
        <span
          className="font-mono text-sm transition-colors duration-200"
          style={{ color: connected ? color : "#7A849B" }}
        >
          {skill}
        </span>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const [connected, setConnected] = useState<Set<string>>(new Set());

  const handleConnect = (skill: string) => {
    setConnected((prev) => {
      const next = new Set(prev);
      if (next.has(skill)) {
        next.delete(skill);
      } else {
        next.add(skill);
      }
      return next;
    });
  };

  const connectAll = () => {
    const allSkills = Object.values(SKILLS).flat();
    setConnected(new Set(allSkills));
  };

  const totalSkills = Object.values(SKILLS).flat().length;
  const connectedCount = connected.size;

  return (
    <Section id="skills" title="Fix Wiring">
      {/* Task header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex items-center justify-between mb-8 max-w-4xl mx-auto"
      >
        <p className="font-mono text-xs text-text-muted">
          Click wires to connect them. {connectedCount}/{totalSkills} connected.
        </p>
        <button
          onClick={connectAll}
          className="font-mono text-xs text-visor-cyan hover:underline underline-offset-4 cursor-pointer"
        >
          Connect all
        </button>
      </motion.div>

      {/* Wiring panel */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto"
      >
        {Object.entries(SKILLS).map(([category, items]) => {
          const color = CATEGORY_COLORS[category];
          return (
            <motion.div key={category} variants={fadeInUp}>
              {/* Category label */}
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-4 h-1 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span
                  className="font-display text-sm uppercase tracking-wider"
                  style={{ color }}
                >
                  {CATEGORY_LABELS[category]}
                </span>
              </div>

              {/* Wires */}
              <div className="space-y-3 bg-space-navy/50 rounded-xl p-4 border border-panel-border/50">
                {items.map((skill, i) => (
                  <Wire
                    key={skill}
                    skill={skill}
                    color={color}
                    index={i}
                    totalInCategory={items.length}
                    connected={connected.has(skill)}
                    onConnect={() => handleConnect(skill)}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Completion indicator */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-8 max-w-4xl mx-auto"
      >
        <div className="h-2 rounded-full bg-space-navy overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-visor-cyan"
            animate={{ width: `${(connectedCount / totalSkills) * 100}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          />
        </div>
        <p className="font-mono text-xs text-text-muted mt-2 text-center">
          {connectedCount === totalSkills
            ? "Task complete!"
            : `${totalSkills - connectedCount} wires remaining`}
        </p>
      </motion.div>
    </Section>
  );
}
