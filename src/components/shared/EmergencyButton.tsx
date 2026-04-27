"use client";

import { motion } from "framer-motion";

type Props = {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
};

export function EmergencyButton({
  onClick,
  children,
  className = "",
  type = "button",
}: Props) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`
        relative font-display text-lg uppercase tracking-wide
        bg-impostor-red text-text-primary
        px-8 py-4 rounded-full
        border-[3px] border-impostor-red/60
        shadow-[0_0_20px_rgba(197,17,17,0.3)]
        hover:shadow-[0_0_30px_rgba(197,17,17,0.5)]
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
