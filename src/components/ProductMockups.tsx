import type { ProductId } from '../data/catalog';
import { normalizeWebsite } from '../lib/kit';
import { BrandMark } from './BrandMark';

interface MockProps {
  name: string;
  logoUrl: string | null;
  color: string;
  industry?: string;
  website?: string;
}

const STARS = [0, 1, 2, 3, 4];

function QrMark() {
  return (
    <svg className="proof-qr" viewBox="0 0 29 29" aria-hidden="true">
      <rect width="29" height="29" fill="#f7f4ee" />
      <path
        fill="#141416"
        d="M2 2h9v9H2zm2 2v5h5V4zm14-2h9v9h-9zm2 2v5h5V4zM2 18h9v9H2zm2 2v5h5v-5zm12-8h2v2h-2zm4 0h2v3h-2zm4 1h3v2h-3zm-8 4h2v2h-2zm3 1h2v4h-2zm4-1h2v2h-2zm3 2h3v2h-3zm-11 4h2v3h-2zm4 1h3v2h-3zm5-1h2v3h-2zm4 2h2v2h-2z"
      />
    </svg>
  );
}

function siteLabel(website?: string): string {
  const normalized = website ? normalizeWebsite(website) : '';
  if (!normalized) return '';
  try {
    return new URL(normalized).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function BusinessCardMock({ name, logoUrl, industry, website }: MockProps) {
  const site = siteLabel(website);
  return (
    <div className="proof-card">
      <span className="proof-card-accent" />
      <div className="proof-card-top">
        <BrandMark name={name} logoUrl={logoUrl} color="" size={28} />
        <div>
          <strong>{name}</strong>
          <span>{industry || 'Local Service'}</span>
        </div>
      </div>
      <div className="proof-card-foot">
        <span>{site || 'Print-ready card'}</span>
      </div>
    </div>
  );
}

export function NfcCardMock({ name, logoUrl }: MockProps) {
  return (
    <div className="mock-nfc">
      <BrandMark name={name} logoUrl={logoUrl} color="" size={22} />
      <div>
        <div className="tiny mock-strong">{name}</div>
        <div className="tiny mock-gold">TAP FOR REVIEW</div>
      </div>
    </div>
  );
}

export function ReviewStandMock({ name, logoUrl }: MockProps) {
  return (
    <div className="proof-stand">
      <div className="proof-stand-face">
        <BrandMark name={name} logoUrl={logoUrl} color="" size={26} />
        <strong>{name}</strong>
        <div className="proof-stars" aria-hidden="true">
          {STARS.map((star) => (
            <span key={star}>★</span>
          ))}
        </div>
        <QrMark />
        <span className="proof-stand-cta">SCAN TO REVIEW</span>
      </div>
      <div className="proof-stand-neck" />
      <div className="proof-stand-base" />
    </div>
  );
}

export function YardSignMock({ name, logoUrl, industry, website }: MockProps) {
  const site = siteLabel(website);
  return (
    <div className="proof-sign">
      <div className="proof-sign-board">
        <span className="proof-sign-band" />
        <BrandMark name={name} logoUrl={logoUrl} color="" size={28} />
        <strong>{name}</strong>
        <span>{[industry || 'Local Service', site].filter(Boolean).join(' · ')}</span>
      </div>
      <div className="proof-sign-stakes">
        <span />
        <span />
      </div>
    </div>
  );
}

export function TruckDecalMock({ name, logoUrl, industry }: MockProps) {
  return (
    <div className="proof-door">
      <div className="proof-door-sheen" />
      <div className="proof-door-mark">
        <BrandMark name={name} logoUrl={logoUrl} color="" size={28} />
        <div>
          <strong>{name}</strong>
          <span>{industry || 'Local Service'}</span>
        </div>
      </div>
      <span className="proof-door-accent" />
    </div>
  );
}

export function ReviewCardMock({ name, logoUrl }: MockProps) {
  return (
    <div className="mock-review">
      <BrandMark name={name} logoUrl={logoUrl} color="" size={20} />
      <div className="tiny mock-strong mock-gap-sm">{name}</div>
      <div className="qr-fake" />
      <div className="tiny">Leave a review</div>
    </div>
  );
}

export function ProposalFolderMock({ name, logoUrl }: MockProps) {
  return (
    <div className="mock-folder">
      <div className="brand-lockup">
        <BrandMark name={name} logoUrl={logoUrl} color="" size={20} />
        <div className="tiny mock-strong">{name}</div>
      </div>
      <div className="tiny mock-accent mock-gap">PROPOSAL</div>
    </div>
  );
}

export function WelcomeKitMock({ name, logoUrl }: MockProps) {
  return (
    <div className="mock-kit">
      <BrandMark name={name} logoUrl={logoUrl} color="" size={26} />
      <div className="tiny mock-gap-sm">{name}</div>
    </div>
  );
}

export function ProductMock({
  id,
  name,
  logoUrl,
  color,
  industry,
}: MockProps & { id: ProductId }) {
  const props = { name, logoUrl, color, industry };
  switch (id) {
    case 'business-cards':
      return <BusinessCardMock {...props} />;
    case 'nfc-tap-cards':
      return <NfcCardMock {...props} />;
    case 'review-stands':
      return <ReviewStandMock {...props} />;
    case 'yard-signs':
      return <YardSignMock {...props} />;
    case 'truck-decals':
      return <TruckDecalMock {...props} />;
    case 'review-cards':
      return <ReviewCardMock {...props} />;
    case 'proposal-folders':
      return <ProposalFolderMock {...props} />;
    case 'welcome-kits':
      return <WelcomeKitMock {...props} />;
    default:
      return null;
  }
}

export function LivePreviewSet({ name, logoUrl, color, industry, website }: MockProps) {
  const props = { name, logoUrl, color, industry, website };
  return (
    <div className="preview-grid">
      <figure className="proof-tile">
        <ReviewStandMock {...props} />
        <figcaption>Review stand</figcaption>
      </figure>
      <figure className="proof-tile">
        <BusinessCardMock {...props} />
        <figcaption>Business card</figcaption>
      </figure>
      <figure className="proof-tile">
        <YardSignMock {...props} />
        <figcaption>Yard sign</figcaption>
      </figure>
      <figure className="proof-tile">
        <TruckDecalMock {...props} />
        <figcaption>Vehicle door</figcaption>
      </figure>
    </div>
  );
}
