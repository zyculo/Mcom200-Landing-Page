import { useState } from 'react';

interface HumraahLogoProps {
  className?: string;
}

export function HumraahLogo({ className = 'h-14 w-auto' }: HumraahLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/assets/aistudio/image_aade97d3.png"
        alt="Humraah Travel logo"
        onError={() => setImgError(true)}
        className={`${className} object-contain`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        fill="#281D1B"
        stroke="#E89B0C"
        strokeWidth="2"
      />
      <circle cx="44" cy="20" r="5" fill="#E89B0C" />
      <path
        d="M10 46L25 22L36 37L43 29L54 46H10Z"
        fill="#7D2613"
        stroke="#FFF8F6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M19 46C24 41 29 40 34 42C39 44 44 43 49 38"
        stroke="#E89B0C"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
