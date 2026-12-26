import type { ReactNode } from 'react';
import type { ProductId } from '../data/catalog';
import { BrandMark } from './BrandMark';

interface MockProps {
  name: string;
  logoUrl: string | null;
  color: string;
  industry?: string;
}

export function BusinessCardMock({ name, logoUrl, color, industry }: MockProps) {
  return (
    <div className="mock-card">
      <span className="accent" style={{ background: color }} />
      <div className="brand-lockup">
        <BrandMark name={name} logoUrl={logoUrl} color={color} size={22} />
        <div>
          <div className="tiny" style={{ fontWeight: 700 }}>{name}</div>
          <div className="tiny" style={{ color: '#6b675f' }}>{industry || 'Local Service'}</div>
        </div>
      </div>
      <div className="tiny" style={{ marginTop: 18, color: '#6b675f' }}>Print-ready business card</div>
    </div>
  );
}

export function NfcCardMock({ name, logoUrl, color }: MockProps) {
  return (
    <div className="mock-nfc">
      <BrandMark name={name} logoUrl={logoUrl} color={color} size={22} />
      <div>
        <div className="tiny" style={{ fontWeight: 700 }}>{name}</div>
        <div className="tiny" style={{ color: '#F2D27C' }}>TAP FOR REVIEW</div>
      </div>
    </div>
  );
}

export function ReviewStandMock({ name, logoUrl, color }: MockProps) {
  return (
    <div className="mock-stand">
      <div className="face">
        <BrandMark name={name} logoUrl={logoUrl} color={color} size={18} />
        <div className="tiny" style={{ fontWeight: 700, marginTop: 4 }}>{name}</div>
        <div className="qr-fake" />
        <div className="tiny" style={{ color, marginTop: 4 }}>REVIEW US</div>
      </div>
      <div className="base" />
    </div>
  );
}

export function YardSignMock({ name, logoUrl, color }: MockProps) {
  return (
    <div className="mock-sign">
      <div className="board" style={{ borderColor: color }}>
        <BrandMark name={name} logoUrl={logoUrl} color={color} size={18} />
        <div className="tiny" style={{ fontWeight: 700, marginTop: 4 }}>{name}</div>
      </div>
      <div className="stakes">
        <span />
        <span />
      </div>
    </div>
  );
}

export function TruckDecalMock({ name, color }: MockProps) {
  return (
    <div className="mock-decal">
      <div className="van">
        <div className="stripe" style={{ background: color }} />
        <div
          className="tiny"
          style={{
            position: 'absolute',
            left: 12,
            top: 12,
            color: 'white',
            fontWeight: 700,
            maxWidth: 110,
          }}
        >
          {name}
        </div>
        <span className="wheel" style={{ left: 22 }} />
        <span className="wheel" style={{ right: 22 }} />
      </div>
    </div>
  );
}

export function ReviewCardMock({ name, logoUrl, color }: MockProps) {
  return (
    <div className="mock-review">
      <BrandMark name={name} logoUrl={logoUrl} color={color} size={20} />
      <div className="tiny" style={{ fontWeight: 700, marginTop: 6 }}>{name}</div>
      <div className="qr-fake" />
      <div className="tiny">Leave a review</div>
    </div>
  );
}

export function ProposalFolderMock({ name, logoUrl, color }: MockProps) {
  return (
    <div className="mock-folder">
      <div className="brand-lockup">
        <BrandMark name={name} logoUrl={logoUrl} color={color} size={20} />
        <div className="tiny" style={{ fontWeight: 700 }}>{name}</div>
      </div>
      <div className="tiny" style={{ marginTop: 18, color }}>PROPOSAL</div>
    </div>
  );
}

export function WelcomeKitMock({ name, logoUrl, color }: MockProps) {
  return (
    <div className="mock-kit" style={{ boxShadow: `inset 0 0 0 2px ${color}` }}>
      <BrandMark name={name} logoUrl={logoUrl} color={color} size={26} />
      <div className="tiny" style={{ marginTop: 6 }}>{name}</div>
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

function PhotoPreview({
  image,
  children,
}: {
  image: string;
  children: ReactNode;
}) {
  return (
    <div className="photo-preview">
      <img src={image} alt="" />
      <div className="photo-preview-stage">{children}</div>
    </div>
  );
}

export function LivePreviewSet({ name, logoUrl, color, industry }: MockProps) {
  return (
    <div className="preview-grid">
      <PhotoPreview image="/images/prod-review-stands.jpg">
        <ReviewStandMock name={name} logoUrl={logoUrl} color={color} />
      </PhotoPreview>
      <PhotoPreview image="/images/prod-business-cards.jpg">
        <BusinessCardMock name={name} logoUrl={logoUrl} color={color} industry={industry} />
      </PhotoPreview>
      <PhotoPreview image="/images/prod-yard-signs.jpg">
        <YardSignMock name={name} logoUrl={logoUrl} color={color} />
      </PhotoPreview>
      <PhotoPreview image="/images/prod-truck-decals.jpg">
        <TruckDecalMock name={name} logoUrl={logoUrl} color={color} />
      </PhotoPreview>
    </div>
  );
}
