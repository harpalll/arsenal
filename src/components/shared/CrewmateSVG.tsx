"use client";

export function CrewmateSVG({
  color = "#3D474E",
  visorColor = "#47FFFC",
  className = "",
  size = 120,
}: {
  color?: string;
  visorColor?: string;
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 300"
      width={size}
      height={size * 1.5}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Body */}
      <path
        d="M60 80 C60 40, 140 40, 140 80 L140 200 C140 240, 120 250, 120 260 L120 280 C120 290, 110 290, 110 280 L110 260 L90 260 L90 280 C90 290, 80 290, 80 280 L80 260 C80 250, 60 240, 60 200 Z"
        fill={color}
        stroke={color}
        strokeWidth="2"
      />
      {/* Backpack */}
      <rect
        x="35"
        y="110"
        width="30"
        height="80"
        rx="14"
        fill={color}
        stroke={color}
        strokeWidth="2"
      />
      {/* Visor */}
      <ellipse
        cx="120"
        cy="100"
        rx="30"
        ry="25"
        fill={visorColor}
        opacity="0.9"
      />
      {/* Visor shine */}
      <ellipse cx="128" cy="92" rx="8" ry="6" fill="white" opacity="0.4" />
    </svg>
  );
}
