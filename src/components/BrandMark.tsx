import { initials } from '../lib/kit';

interface BrandMarkProps {
  name: string;
  logoUrl: string | null;
  color: string;
  size?: number;
}

export function BrandMark({ name, logoUrl, color, size = 28 }: BrandMarkProps) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size, borderRadius: 6, objectFit: 'cover' }}
      />
    );
  }

  return (
    <span
      className="brand-fallback"
      style={{ width: size, height: size, background: color }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
