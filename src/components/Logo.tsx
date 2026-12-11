import { useId } from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-9 w-9' }: LogoProps) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Web Tech Solutions logo">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="15" fill="#0a0f1e" stroke={`url(#${gradientId})`} strokeWidth="2.5" />
      <path d="M18 14h28" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M32 14v11" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M15 27l7 22 10-17 10 17 7-22"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
