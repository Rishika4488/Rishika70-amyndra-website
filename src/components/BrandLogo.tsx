import {BRAND_LOGOS} from '../data/amyndraData';

interface BrandLogoProps {
  brand: 'amyndra' | 'dasc';
  className?: string;
}

/**
 * Renders the official Amyndra Labs and DASC logos seamlessly against dark #000000 surfaces.
 * - Amyndra logo is black ink on white paper -> `invert contrast-125 mix-blend-screen` renders
 *   crisp pure white ink on black with zero bounding box.
 * - DASC logo has a native dark background -> `mix-blend-screen` blends cleanly into black
 *   while preserving the official DASC emblem geometry and dual wave colors.
 */
export function BrandLogo({brand, className = 'h-10 w-auto'}: BrandLogoProps) {
  if (brand === 'amyndra') {
    return (
      <img
        src={BRAND_LOGOS.amyndra}
        alt="Amyndra Labs — Intelligence Science"
        referrerPolicy="no-referrer"
        className={`select-none object-contain invert contrast-125 mix-blend-screen ${className}`}
      />
    );
  }

  return (
    <img
      src={BRAND_LOGOS.dasc}
      alt="DASC — Delhi AI Alignment and Safety Collective"
      referrerPolicy="no-referrer"
      className={`select-none object-contain mix-blend-screen ${className}`}
    />
  );
}
