import React from 'react';

export function Logo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sarkari Yojana Saathi emblem"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="sysBadgeBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A2F" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0E8A57" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#sysBadgeBg)" />
      <rect x="3" y="3" width="42" height="42" rx="11.5" fill="#0B1F3A" />
      {/* Subtle Ashoka-inspired ring */}
      <circle cx="24" cy="24" r="13.5" stroke="#F58C38" strokeWidth="1.8" strokeOpacity="0.9" />
      <circle cx="24" cy="24" r="9.5" stroke="#6EE7B7" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Central Voice Microphone / Spark */}
      <rect x="20.5" y="15.5" width="7" height="12" rx="3.5" fill="#FFFFFF" />
      <path
        d="M17.5 24C17.5 27.59 20.41 30.5 24 30.5C27.59 30.5 30.5 27.59 30.5 24"
        stroke="#F58C38"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M24 30.5V34" stroke="#6EE7B7" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20.5 34H27.5" stroke="#6EE7B7" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
