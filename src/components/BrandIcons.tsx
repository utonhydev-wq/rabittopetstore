import { useState } from 'react';
import { RABITTO } from '../data/rabittoData';

interface IconProps {
  className?: string;
}

/** Official WhatsApp inline vector SVG */
export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.766.461 3.489 1.337 5.008L2 22l5.107-1.339a9.97 9.97 0 0 0 4.924 1.298h.004c5.522 0 10.015-4.492 10.015-10.015 0-2.675-1.042-5.19-2.934-7.082A9.95 9.95 0 0 0 12.031 2Zm5.839 14.187c-.248.698-1.444 1.336-2.008 1.421-.514.078-1.182.111-1.908-.12-.441-.14-1.009-.327-1.734-.64-3.051-1.318-5.043-4.405-5.195-4.608-.152-.203-1.241-1.651-1.241-3.15 0-1.498.785-2.235 1.064-2.54.279-.304.609-.38.812-.38.203 0 .406.002.584.011.187.009.438-.071.685.524.254.61.863 2.108.939 2.26.076.153.127.33.025.533-.101.203-.152.33-.304.508-.152.177-.32.397-.457.533-.152.152-.31.317-.133.621.178.304.789 1.302 1.694 2.109 1.164 1.038 2.145 1.36 2.45 1.512.304.152.482.127.66-.076.178-.203.761-.888.964-1.193.203-.304.406-.254.685-.152.279.101 1.776.838 2.081.99.304.152.507.228.583.355.077.127.077.736-.171 1.434Z" />
    </svg>
  );
}

/** Official Instagram inline vector SVG */
export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.2" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.35" cy="6.65" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Clean inline vector Sun icon for Light Mode toggle */
export function SunIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56" />
    </svg>
  );
}

/** Clean inline vector Moon icon for Dark Mode toggle */
export function MoonIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.354 14.354A8.5 8.5 0 0 1 9.646 3.646 8.502 8.502 0 1 0 20.354 14.354Z" />
    </svg>
  );
}

/** Brand-aligned customer care chat SVG (no sparkles, no generic robot) */
export function RabittoChatIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 11.4c0 4.55-3.82 8.2-8.5 8.2-1.38 0-2.69-.31-3.85-.87L3.5 20l1.25-3.95A7.94 7.94 0 0 1 3.5 11.4c0-4.55 3.82-8.2 8.5-8.2s8.5 3.65 8.5 8.2Z" />
      <circle cx="9.25" cy="11.2" r="0.95" fill="currentColor" stroke="none" />
      <circle cx="12" cy="11.2" r="0.95" fill="currentColor" stroke="none" />
      <circle cx="14.75" cy="11.2" r="0.95" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Google Maps Pin inline SVG */
export function MapPinSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s6.75-5.6 6.75-11.25a6.75 6.75 0 1 0-13.5 0C5.25 15.4 12 21 12 21Z" />
      <circle cx="12" cy="9.75" r="2.35" />
    </svg>
  );
}

/** Google Review Star inline SVG */
export function GoogleReviewIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m12 3.5 2.58 5.23 5.77.84-4.18 4.07.99 5.75L12 16.68l-5.16 2.71.99-5.75-4.18-4.07 5.77-.84L12 3.5Z" />
    </svg>
  );
}

interface LogoEmblemProps {
  size?: 'xs' | 'sm' | 'md' | 'hero';
  className?: string;
}

/** Official Rabitto Pet Store circular emblem (never crops edges, clean white disc) */
export function LogoEmblem({ size = 'sm', className = '' }: LogoEmblemProps) {
  const [failed, setFailed] = useState(false);

  const sizeStyles: Record<NonNullable<LogoEmblemProps['size']>, string> = {
    xs: 'w-8 h-8 p-0.5',
    sm: 'w-9 h-9 sm:w-10 sm:h-10 p-1',
    md: 'w-12 h-12 p-1.5',
    hero: 'w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 p-4 sm:p-5',
  };

  return (
    <div
      className={`rounded-full aspect-square bg-white flex items-center justify-center shrink-0 overflow-hidden ring-1 ring-[#EAE2D8] dark:ring-white/15 ${sizeStyles[size]} ${className}`}
    >
      {!failed ? (
        <img
          src={RABITTO.logoUrl}
          alt="Logo oficial da Rabitto Pet Store"
          referrerPolicy="no-referrer"
          loading={size === 'hero' || size === 'sm' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full h-full rounded-full object-contain select-none"
        />
      ) : (
        <span
          className="font-display font-bold text-[#EA580C] text-center leading-tight text-xs sm:text-base"
          aria-label="Rabitto Pet Store"
        >
          Rabitto
        </span>
      )}
    </div>
  );
}
