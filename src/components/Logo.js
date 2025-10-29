// src/components/Logo.js
import React from "react";

/**
 * OrganLink logo: Shield-like composition replaced by a Red Cross with heartbeat line integrated.
 * Scales well (SVG). Color adapts by props or CSS.
 */
export default function Logo({ width = 48, height = 48, color = "#D92D2D" }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="OrganLink logo"
      role="img"
    >
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#c62828" />
          <stop offset="1" stopColor="#8b0000" />
        </linearGradient>
        <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Background rounded shield */}
      <g filter="url(#s)">
        <rect
          x="6"
          y="6"
          width="108"
          height="108"
          rx="18"
          ry="18"
          fill="#1f1f1f"
          opacity="0.06"
        />
      </g>

      {/* Cross */}
      <g transform="translate(20,18)">
        <rect x="28" y="6" width="24" height="60" rx="4" fill="url(#g1)" />
        <rect x="6" y="28" width="60" height="24" rx="4" fill="url(#g1)" />
      </g>

      {/* Heartbeat path overlay (white) */}
      <g transform="translate(4,6)">
        <path
          d="M8 60 L20 36 L28 48 L36 40 L46 40 L54 28 L66 72 L78 44"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0,0) scale(1.05)"
        />
      </g>

      {/* subtle wing lines to hint at drone movement */}
      <g opacity="0.25" transform="translate(2,10)" stroke="#D92D2D" strokeWidth="2" strokeLinecap="round">
        <path d="M6 28 q18 -8 36 -6" fill="none" />
        <path d="M6 40 q18 8 36 10" fill="none" />
      </g>
    </svg>
  );
}
