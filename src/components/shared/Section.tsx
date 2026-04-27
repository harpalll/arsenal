"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

type Props = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className = "" }: Props) {
  return (
    <section
      id={id}
      className={`relative w-full max-w-6xl mx-auto px-6 py-20 ${className}`}
    >
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="font-display text-3xl md:text-4xl text-emergency-yellow uppercase tracking-wide mb-12 text-center"
      >
        {title}
      </motion.h2>
      {children}
    </section>
  );
}
