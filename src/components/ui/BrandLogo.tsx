import logoFull from '../../assets/logo-full.png';

interface BrandLogoProps {
  /** Sizing classes (height/width) for the rounded-square tile. */
  className?: string;
}

/**
 * The complete PRYONX lockup (mark + wordmark + tagline) inside a white
 * rounded-square tile, so the full official logo is shown in a rounded shape.
 * Used in the header and footer.
 */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-flex aspect-square items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/20 shadow-lg shadow-black/30 ${className}`}
    >
      <img
        src={logoFull}
        alt=""
        width="584"
        height="390"
        draggable={false}
        className="h-full w-full select-none object-contain p-[7%]"
      />
    </span>
  );
}
