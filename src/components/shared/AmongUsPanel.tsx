"use client";

import { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "beige" | "red" | "cyan";
};

const borderColors = {
  default: "border-panel-border",
  beige: "border-panel-beige",
  red: "border-impostor-red",
  cyan: "border-visor-cyan",
};

export function AmongUsPanel({
  children,
  className = "",
  variant = "default",
}: PanelProps) {
  return (
    <div
      className={`
        relative rounded-2xl border-[3px] ${borderColors[variant]}
        bg-space-navy/80 backdrop-blur-sm
        p-6 ${className}
      `}
    >
      {children}
    </div>
  );
}
