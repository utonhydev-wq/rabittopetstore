/**
 * Authorial minimalist SVG line-art & editorial framing illustrations.
 * Always rendered inside overflow-hidden pointer-events-none containers.
 */

export function HeroEditorialLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Concentric architectural hairlines centered behind emblem */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="w-full h-full text-[#1F1A17]/[0.09] dark:text-[#F5F1EC]/[0.09]"
      >
        <circle cx="210" cy="210" r="142" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="210"
          cy="210"
          r="182"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <line x1="210" y1="12" x2="210" y2="38" stroke="currentColor" strokeWidth="1" />
        <line x1="210" y1="382" x2="210" y2="408" stroke="currentColor" strokeWidth="1" />
        <line x1="12" y1="210" x2="38" y2="210" stroke="currentColor" strokeWidth="1" />
        <line x1="382" y1="210" x2="408" y2="210" stroke="currentColor" strokeWidth="1" />

        {/* Minimalist dog silhouette (top-left orbit) */}
        <g
          transform="translate(46 42)"
          className="text-[#EA580C]/55 dark:text-[#F97316]/55"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 24c0-7 4.5-12 11-12 3 0 5.5 1 7.2 2.8L35 12c1.2 2.6.8 6.4-.8 9.2 1.1 2.2 1.3 4.8.3 7.2-1.2 2.8-4.2 4.6-8.2 4.6h-5.8c-5 0-8.5-3.6-8.5-9Z" />
          <path d="M13.5 17.5C10 18.8 8.5 22.5 9.5 26" />
          <circle cx="23.5" cy="20.5" r="1" fill="currentColor" stroke="none" />
          <path d="M29.5 23.2c.8.5 1.7.5 2.4 0" />
        </g>

        {/* Minimalist cat silhouette (bottom-right orbit) */}
        <g
          transform="translate(324 322)"
          className="text-[#EA580C]/55 dark:text-[#F97316]/55"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 25c0-6.5 4.2-10.5 10.5-10.5S33 18.5 33 25c0 5.4-4 9-10.5 9S12 30.4 12 25Z" />
          <path d="M14.5 17.5 13 9.5l6.5 4.5" />
          <path d="M30.5 17.5 32 9.5l-6.5 4.5" />
          <circle cx="19" cy="23.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="26" cy="23.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M9 24.5h4M9.5 27.5l3.5-.5M36 24.5h-4M35.5 27.5l-3.5-.5" />
        </g>

        {/* Subtle paw print (top-right) */}
        <g
          transform="translate(332 54)"
          className="text-[#1F1A17]/25 dark:text-[#F5F1EC]/25"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          <ellipse cx="14" cy="12" rx="2.3" ry="3.2" />
          <ellipse cx="21" cy="9.5" rx="2.3" ry="3.2" />
          <ellipse cx="28" cy="12" rx="2.3" ry="3.2" />
          <path d="M13.5 21.5c0-3.2 3.3-5.8 7.5-5.8s7.5 2.6 7.5 5.8c0 2.1-1.9 3.5-4.3 3.5-1.4 0-2.1-.6-3.2-.6s-1.8.6-3.2.6c-2.4 0-4.3-1.4-4.3-3.5Z" />
        </g>

        {/* Subtle paw print (bottom-left) */}
        <g
          transform="translate(52 330)"
          className="text-[#1F1A17]/20 dark:text-[#F5F1EC]/20"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          <ellipse cx="14" cy="12" rx="2" ry="2.8" />
          <ellipse cx="20.5" cy="9.8" rx="2" ry="2.8" />
          <ellipse cx="27" cy="12" rx="2" ry="2.8" />
          <path d="M14 20.5c0-2.8 2.9-5 6.5-5s6.5 2.2 6.5 5c0 1.9-1.7 3-3.8 3-1.2 0-1.8-.5-2.7-.5s-1.5.5-2.7.5c-2.1 0-3.8-1.1-3.8-3Z" />
        </g>
      </svg>
    </div>
  );
}

export function GroomingLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-4 -bottom-4 w-44 h-44 sm:w-52 sm:h-52 overflow-hidden select-none text-[#1F1A17]/[0.08] dark:text-[#F5F1EC]/[0.08]"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
      >
        {/* Grooming scissors */}
        <circle cx="54" cy="122" r="14" />
        <circle cx="96" cy="134" r="14" />
        <path d="M64 112 138 42" />
        <path d="M88 122 118 32" />
        <circle cx="93" cy="85" r="2.2" fill="currentColor" />
        {/* Gentle bath bubbles */}
        <circle cx="48" cy="64" r="11" className="text-[#EA580C]/35 dark:text-[#F97316]/35" />
        <circle cx="72" cy="44" r="6" className="text-[#EA580C]/35 dark:text-[#F97316]/35" />
        <circle cx="32" cy="84" r="4.5" />
        {/* Water drop */}
        <path
          d="M144 96c0 9-6.5 15-13 15s-13-6-13-15c0-8 13-22 13-22s13 14 13 22Z"
          className="text-[#EA580C]/30 dark:text-[#F97316]/30"
        />
      </svg>
    </div>
  );
}

export function VetLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-3 -bottom-3 w-44 h-44 overflow-hidden select-none text-[#1F1A17]/[0.08] dark:text-[#F5F1EC]/[0.08]"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
      >
        {/* Stethoscope loop */}
        <path d="M46 38v28a24 24 0 0 0 48 0V38" />
        <path d="M40 38h12M88 38h12" />
        <path d="M70 90v20c0 16 12 28 28 28s28-12 28-28v-14" />
        <circle cx="126" cy="86" r="10" />
        <circle cx="126" cy="86" r="3.5" className="text-[#EA580C]/45 dark:text-[#F97316]/45" />
        {/* Echocardiogram / ECG waveform */}
        <path
          d="M16 146h28l8-14 10 26 11-36 10 24h24"
          className="text-[#EA580C]/45 dark:text-[#F97316]/45"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}

export function PetShopLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-3 -bottom-3 w-44 h-44 overflow-hidden select-none text-[#1F1A17]/[0.08] dark:text-[#F5F1EC]/[0.08]"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
      >
        {/* Collar & tag */}
        <ellipse cx="96" cy="64" rx="42" ry="15" />
        <path d="M96 79v12" />
        <circle cx="96" cy="100" r="9" className="text-[#EA580C]/40 dark:text-[#F97316]/40" />
        {/* Pet bowl */}
        <path d="M38 148h96l-10-28H48l-10 28Z" />
        <path d="M52 134h68" />
        {/* Minimal paw mark */}
        <circle cx="144" cy="112" r="3.2" />
        <circle cx="154" cy="108" r="3.2" />
        <circle cx="162" cy="114" r="3.2" />
        <path d="M144 126c0-4 4.2-7 9.5-7s9.5 3 9.5 7c0 2.5-2.4 4-5.4 4-1.7 0-2.5-.8-4.1-.8s-2.4.8-4.1.8c-3 0-5.4-1.5-5.4-4Z" />
      </svg>
    </div>
  );
}

export function DeliveryLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 w-64 h-44 overflow-hidden select-none text-[#1F1A17]/[0.08] dark:text-[#F5F1EC]/[0.08]"
    >
      <svg
        viewBox="0 0 260 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
      >
        {/* Editorial route path */}
        <path
          d="M24 128 C78 128, 72 56, 134 56 C188 56, 186 112, 236 112"
          strokeDasharray="5 6"
          className="text-[#EA580C]/45 dark:text-[#F97316]/45"
        />
        <circle cx="24" cy="128" r="5" className="text-[#EA580C]/55 dark:text-[#F97316]/55" />
        <circle cx="134" cy="56" r="5" className="text-[#EA580C]/55 dark:text-[#F97316]/55" />
        <circle cx="236" cy="112" r="5" className="text-[#EA580C]/55 dark:text-[#F97316]/55" />

        {/* Minimalist parcel box */}
        <rect x="114" y="84" width="38" height="32" rx="4" />
        <path d="M114 96h38M133 84v12" />
        {/* Subtle grid marks */}
        <path d="M188 26h14M195 19v14" />
        <path d="M46 42h12M52 36v12" />
      </svg>
    </div>
  );
}

export function LocationMapArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none text-[#1F1A17]/[0.06] dark:text-[#F5F1EC]/[0.06]"
    >
      <svg
        viewBox="0 0 420 260"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Clean street grid lines */}
        <path d="M0 64 L420 42" />
        <path d="M0 144 L420 124" />
        <path d="M0 218 L420 202" />
        <path d="M96 0 L76 260" />
        <path d="M224 0 L206 260" />
        <path d="M342 0 L328 260" />

        {/* Architectural radar rings at store pin */}
        <circle
          cx="326"
          cy="128"
          r="26"
          className="text-[#EA580C]/25 dark:text-[#F97316]/25"
        />
        <circle
          cx="326"
          cy="128"
          r="52"
          strokeDasharray="4 6"
          className="text-[#EA580C]/20 dark:text-[#F97316]/20"
        />
        <circle
          cx="326"
          cy="128"
          r="5"
          fill="currentColor"
          className="text-[#EA580C]/55 dark:text-[#F97316]/55"
        />
      </svg>
    </div>
  );
}
