import { initials } from '../lib/kit';

interface BrandMarkProps {
  name: string;
  logoUrl: string | null;
  color: string;
  size?: number;
}

export function BrandMark({ name, logoUrl, size = 28 }: BrandMarkProps) {
  if (logoUrl) {
    return (
      <img
        className="brand-logo"
        src={logoUrl}
        alt=""
        width={size}
        height={size}
        data-size={size}
      />
    );
  }

  return (
    <span className="brand-fallback" data-size={size} aria-hidden="true">
      {initials(name)}
    </span>
  );
}
