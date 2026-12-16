import React from 'react';

interface DoodleProps {
  className?: string;
}

/**
 * Nuvenzinha artesanal suave para composição de fundo.
 */
export function CloudDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 74"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M27 59H93C104.5 59 113 50.5 113 39.5C113 29.2 105.2 21 95.2 20.1C91.8 9.8 82.1 3 70.5 3C57.9 3 47.4 11.7 45 23.6C42.9 22.7 40.5 22.2 38 22.2C27.5 22.2 19 30.2 18.2 40.4C11.4 41.6 6.5 47.2 6.5 53.8C6.5 56.8 14.5 59 27 59Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Chocalho de bebê desenhado à mão.
 */
export function RattleDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 76 76"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle
        cx="48"
        cy="26"
        r="18"
        fill="#FCE3D8"
        stroke="#E87A64"
        strokeWidth="2.4"
      />
      <path
        d="M36 16C43 21 51 29 56 38"
        stroke="#E87A64"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <circle cx="49" cy="21" r="2.2" fill="#E87A64" />
      <circle cx="55" cy="28" r="2.2" fill="#7AB39A" />
      <circle cx="42" cy="29" r="2.2" fill="#F2C14E" />
      <path
        d="M35 39L21 53"
        stroke="#E87A64"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="17"
        cy="57"
        r="7"
        fill="#D6E7D9"
        stroke="#6B9E87"
        strokeWidth="2.4"
      />
    </svg>
  );
}

/**
 * Alfinete de fralda artesanal.
 */
export function SafetyPinDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M23 55L53 25C58 20 65 20 69 24C73 28 73 35 68 40L39 67"
        stroke="#6B9E87"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M20 58L49 29"
        stroke="#6B9E87"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle
        cx="21"
        cy="58"
        r="7.5"
        fill="#FDE199"
        stroke="#D49B2A"
        strokeWidth="2.4"
      />
      <rect
        x="50"
        y="17"
        width="16"
        height="11"
        rx="5.5"
        transform="rotate(45 50 17)"
        fill="#FBC7B7"
        stroke="#E87A64"
        strokeWidth="2.2"
      />
    </svg>
  );
}

/**
 * Estrelinha desenhada à mão.
 */
export function HandStarDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 4L21.4 12.8L30.8 13.6L23.6 19.7L25.8 29L18 24L10.2 29L12.4 19.7L5.2 13.6L14.6 12.8L18 4Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Coração desenhado à mão.
 */
export function HandHeartDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 30C18 30 6 22.8 6 13.6C6 9.5 9.1 6.5 13 6.5C15.5 6.5 17.3 7.8 18 9.6C18.7 7.8 20.5 6.5 23 6.5C26.9 6.5 30 9.5 30 13.6C30 22.8 18 30 18 30Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Varalzinho de bandeirinhas delicadas de chá de bebê.
 */
export function BuntingDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 320 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M4 10C90 36 230 36 316 10"
        stroke="#C9BEB3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M36 18L58 42L72 23Z" fill="#FBC7B7" fillOpacity="0.7" stroke="#E87A64" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M92 26L112 49L129 29Z" fill="#D6E7D9" fillOpacity="0.8" stroke="#6B9E87" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M148 30L166 52L184 30Z" fill="#FDE199" fillOpacity="0.8" stroke="#D49B2A" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M204 28L222 49L240 25Z" fill="#D9E8F7" fillOpacity="0.8" stroke="#6FA3D6" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M258 21L276 42L292 16Z" fill="#F6D5E0" fillOpacity="0.8" stroke="#D47493" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Fraldinha fofa desenhada à mão.
 */
export function DiaperDoodle({ className = '' }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 72 60"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M10 14H62V26C62 40 50 50 36 50C22 50 10 40 10 26V14Z"
        fill="#FFFFFF"
        fillOpacity="0.75"
        stroke="#6B9E87"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M10 23H62"
        stroke="#6B9E87"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <rect x="8" y="16" width="10" height="6" rx="3" fill="#FBC7B7" stroke="#E87A64" strokeWidth="1.8" />
      <rect x="54" y="16" width="10" height="6" rx="3" fill="#FBC7B7" stroke="#E87A64" strokeWidth="1.8" />
      <path
        d="M28 33C31 36 41 36 44 33"
        stroke="#E87A64"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
