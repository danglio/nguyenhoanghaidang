import React from 'react';

/**
 * Dang Lio — Clean Geometric Swiss Monogram (DL)
 * Synchronized with favicon.svg and app icon.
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
      <rect
        x="28"
        y="28"
        width="456"
        height="456"
        rx="100"
        fill="none"
        stroke="#D4A962"
        strokeOpacity="0.32"
        strokeWidth="4"
      />
      <path
        d="M104 148 H172 C238 148 280 190 280 256 C280 322 238 364 172 364 H104 Z M142 182 V330 H170 C216 330 242 301 242 256 C242 211 216 182 170 182 Z"
        className="fill-[#F7F4EC] dark:fill-[#141210]"
        fillRule="evenodd"
      />
      <path
        d="M306 148 H344 V330 H408 V364 H306 Z"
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
