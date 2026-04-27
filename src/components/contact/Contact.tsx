"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "../shared/Section";
import { AmongUsPanel } from "../shared/AmongUsPanel";
import { EmergencyButton } from "../shared/EmergencyButton";
import { SITE } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Section id="contact" title="Emergency Meeting">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-xl mx-auto"
      >
        <motion.div variants={fadeInUp}>
          <AmongUsPanel variant="red" className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-impostor-red/20 border-2 border-impostor-red flex items-center justify-center">
              <span className="text-3xl">🚨</span>
            </div>

            <h3 className="font-display text-2xl text-text-primary">
              Who&apos;s Sus?
            </h3>
            <p className="font-mono text-sm text-text-muted mt-2">
              Cast your vote — or just say hi.
            </p>

            {!submitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-8 space-y-4 text-left"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1.5"
                  >
                    Crewmate Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full bg-space-dark border-2 border-panel-border rounded-xl px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-visor-cyan focus:outline-none transition-colors duration-200"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1.5"
                  >
                    Comms Channel
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full bg-space-dark border-2 border-panel-border rounded-xl px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-visor-cyan focus:outline-none transition-colors duration-200"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="font-mono text-xs text-text-muted uppercase tracking-wider block mb-1.5"
                  >
                    Evidence
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full bg-space-dark border-2 border-panel-border rounded-xl px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-visor-cyan focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="What's on your mind?"
                  />
                </div>
                <div className="text-center pt-2">
                  <EmergencyButton type="submit">
                    Vote to Hire
                  </EmergencyButton>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="mt-8 py-8"
              >
                <p className="font-display text-xl text-visor-cyan">
                  Vote Submitted!
                </p>
                <p className="font-mono text-sm text-text-muted mt-2">
                  I&apos;ll get back to you before the next round starts.
                </p>
                <p className="font-mono text-xs text-text-muted mt-4">
                  Or reach me directly at{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-visor-cyan hover:underline underline-offset-4"
                  >
                    {SITE.email}
                  </a>
                </p>
              </motion.div>
            )}
          </AmongUsPanel>
        </motion.div>
      </motion.div>
    </Section>
  );
}
