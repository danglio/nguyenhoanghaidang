import React from 'react';

/**
 * Dang Lio — Geometric Studio Mark (Concept C)
 * Abstract L + D quarter-arch monogram synchronized with app icon & favicon.
 */
export function DangLioEmblem({ className = 'w-8 h-8' }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="16"
        y="16"
        width="480"
        height="480"
        rx="112"
        className="fill-[#1C1915] dark:fill-[#F4F0E8]"
      />
      <path
        d="M148 124 H212 V312 H368 V376 H148 Z"
        className="fill-[#F7F4EC] dark:fill-[#141210]"
      />
      <path
        d="M254 124 H270 C338 124 384 170 384 238 V266 H322 V240 C322 204 298 184 266 184 H254 Z"
        className="fill-[#D4A962] dark:fill-[#9A7234]"
      />
    </svg>
  );
}

export function DangLioFullLogo() {
  return (
    <div className="flex items-center space-x-2.5 group cursor-pointer">
      <DangLioEmblem className="w-8 h-8 transition-transform duration-200 group-hover:scale-[1.03]" />
      <span className="font-serif tracking-[0.18em] sm:tracking-[0.22em] text-sm sm:text-[15px] font-bold text-[#1C1915] dark:text-[#F4F0E8] uppercase leading-none whitespace-nowrap select-none">
        DANG LIO
      </span>
    </div>
  );
}

export default DangLioFullLogo;
