import { FOUNDATION_INFO, MEDIA_ASSETS } from '../data/foundationData';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
  decorative?: boolean;
}

export function BrandMark({
  className = 'w-9 h-9',
  inverted = false,
  decorative = true,
}: BrandMarkProps) {
  const image = (
    <img
      src={MEDIA_ASSETS.logo}
      alt={decorative ? '' : `Logo Resmi ${FOUNDATION_INFO.name}`}
      aria-hidden={decorative ? 'true' : undefined}
      referrerPolicy="no-referrer"
      className="w-full h-full object-contain"
    />
  );

  if (inverted) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-white p-1 shrink-0 ${className}`}
      >
        {image}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      {image}
    </span>
  );
}
