"use client";

import { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "beige" | "red" | "cyan";
};

const borderColors = {
  default: "border-panel-border",
  beige: "border-panel-beige/60",
  red: "border-impostor-red/50",
  cyan: "border-visor-cyan/40",
};

export function AmongUsPanel({
  children,
  className = "",
  variant = "default",
}: PanelProps) {
  return (
    <div
      className={`
        relative rounded-2xl border-2 ${borderColors[variant]}
        bg-space-navy/70 backdrop-blur-sm
        p-6 transition-colors duration-200
        ${className}
      `}
    >
      {children}
    </div>
  );
}
