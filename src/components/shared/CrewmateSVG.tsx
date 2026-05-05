"use client";

export function CrewmateSVG({
  color = "#2C3038",
  visorColor = "#6EE7E7",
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
      viewBox="0 0 200 220"
      width={size}
      height={size * 1.1}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shadow */}
      <ellipse cx="105" cy="210" rx="50" ry="8" fill="black" opacity="0.15" />

      {/* Backpack */}
      <rect
        x="28"
        y="90"
        width="32"
        height="70"
        rx="16"
        fill={color}
      />

      {/* Body - chunky and round */}
      <path
        d="M55 45 C55 20, 155 20, 155 45 L155 150 C155 175, 145 185, 140 190 L140 200 C140 208, 130 208, 130 200 L130 192 L80 192 L80 200 C80 208, 70 208, 70 200 L70 190 C65 185, 55 175, 55 150 Z"
        fill={color}
      />

      {/* Visor - large and prominent */}
      <ellipse
        cx="125"
        cy="80"
        rx="35"
        ry="30"
        fill={visorColor}
        opacity="0.85"
      />
      {/* Visor inner shadow */}
      <ellipse
        cx="125"
        cy="85"
        rx="28"
        ry="22"
        fill={visorColor}
        opacity="0.3"
      />
      {/* Visor shine */}
      <ellipse cx="135" cy="70" rx="10" ry="8" fill="white" opacity="0.35" />
      <ellipse cx="140" cy="68" rx="4" ry="3" fill="white" opacity="0.5" />
    </svg>
  );
}
