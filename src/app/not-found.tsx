"use client";

import { motion } from "framer-motion";
import { CrewmateSVG } from "@/components/shared/CrewmateSVG";
import { EmergencyButton } from "@/components/shared/EmergencyButton";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      {/* Kill animation: crewmate body */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <motion.div
          animate={{ rotate: [0, -15, 15, -10, 0] }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <CrewmateSVG size={120} color="#C51111" />
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 20 }}
        className="font-display text-6xl md:text-8xl text-impostor-red mt-8"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="font-display text-xl text-text-primary mt-4"
      >
        <span className="text-impostor-red">This page</span> was An Impostor.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="font-mono text-sm text-text-muted mt-2"
      >
        1 Impostor remains.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="mt-10"
      >
        <Link href="/">
          <EmergencyButton>Back to Lobby</EmergencyButton>
        </Link>
      </motion.div>
    </div>
  );
}
