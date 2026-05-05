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
      viewBox="0 0 220 240"
      width={size}
      height={size * 1.09}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shadow */}
      <ellipse cx="115" cy="232" rx="55" ry="8" fill="black" opacity="0.12" />

      {/* Backpack */}
      <rect
        x="25"
        y="85"
        width="35"
        height="75"
        rx="17"
        fill={color}
      />

      {/* Body - wide and round like actual Among Us */}
      <path
        d="M60 50 C60 20, 170 20, 170 50 L170 145 C170 168, 160 175, 155 180 L155 180 L155 180 L155 180 Z"
        fill={color}
      />
      {/* Left leg - thick and visible */}
      <path
        d="M70 165 L70 215 C70 225, 100 225, 100 215 L100 165 C90 172, 80 172, 70 165 Z"
        fill={color}
      />
      {/* Right leg - thick and visible */}
      <path
        d="M120 165 L120 215 C120 225, 150 225, 150 215 L150 165 C140 172, 130 172, 120 165 Z"
        fill={color}
      />
      {/* Gap between legs */}
      <rect x="100" y="165" width="20" height="40" fill="transparent" />

      {/* Body lower portion connecting to legs */}
      <path
        d="M60 50 C60 20, 170 20, 170 50 L170 155 C170 172, 155 180, 150 180 L150 165 L120 165 L120 180 L100 180 L100 165 L70 165 L70 180 C65 180, 60 172, 60 155 Z"
        fill={color}
      />

      {/* Visor - large and prominent */}
      <ellipse
        cx="135"
        cy="78"
        rx="40"
        ry="33"
        fill={visorColor}
        opacity="0.85"
      />
      {/* Visor depth */}
      <ellipse
        cx="135"
        cy="82"
        rx="32"
        ry="25"
        fill={visorColor}
        opacity="0.25"
      />
      {/* Visor shine */}
      <ellipse cx="148" cy="67" rx="12" ry="9" fill="white" opacity="0.3" />
      <ellipse cx="153" cy="64" rx="5" ry="3.5" fill="white" opacity="0.5" />
    </svg>
  );
}
