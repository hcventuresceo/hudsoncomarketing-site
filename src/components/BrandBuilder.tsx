import { ACCENT_COLORS, INDUSTRIES } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { displayName } from '../lib/kit';
import { LivePreviewSet } from './ProductMockups';
import { QuoteSummary } from './QuoteSummary';

export function BrandBuilder() {
  const {
    kit,
    logoError,
    setBusinessName,
    setIndustry,
    setWebsite,
    setAccentColor,
    setNotes,
    uploadLogo,
    clearLogo,
  } = useKit();

  const name = displayName(kit);

  return (
    <section className="section section-ink" id="brand-builder">
      <div className="container">
        <p className="kicker">Brand Builder</p>
        <h2 className="section-title" style={{ margin: '10px 0 12px' }}>
          Professional branding. Built in minutes.
        </h2>
        <p className="section-copy" style={{ marginBottom: 28 }}>
          Enter your details, preview the kit, and send a quote request. Logo files stay in your browser.
        </p>

        <div className="builder-layout">
          <form className="builder-panel" onSubmit={(event) => event.preventDefault()}>
            <div className="field">
              <label htmlFor="business-name">1. Business name</label>
              <input
                id="business-name"
                value={kit.businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder="Your business name"
                autoComplete="organization"
                maxLength={48}
              />
            </div>

            <fieldset className="field" style={{ border: 0, padding: 0, margin: '0 0 16px' }}>
              <legend>2. Pick your industry</legend>
              <div className="industry-pills">
                {INDUSTRIES.map((industry) => (
                  <button
                    key={industry}
                    type="button"
                    className={`industry-pill ${kit.industry === industry ? 'selected' : ''}`}
                    onClick={() => setIndustry(industry)}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="website">3. Website URL (optional)</label>
              <input
                id="website"
                value={kit.website}
                onChange={(event) => setWebsite(event.target.value)}
                placeholder="https://yourbusiness.com"
                inputMode="url"
                autoComplete="url"
              />
            </div>

            <fieldset className="field" style={{ border: 0, padding: 0, margin: '0 0 16px' }}>
              <legend>4. Brand accent color</legend>
              <div className="color-row">
                {ACCENT_COLORS.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`color-swatch ${kit.accentColor === color.value ? 'selected' : ''}`}
                    style={{ background: color.value }}
                    aria-label={color.label}
                    onClick={() => setAccentColor(color.value)}
                  />
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="logo-upload">5. Upload a logo (optional)</label>
              <div className="logo-drop">
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) => {
                    uploadLogo(event.target.files?.[0] ?? null);
                    event.target.value = '';
                  }}
                />
                <p className="section-copy">PNG, JPG, or WebP. Max 2 MB. Preview stays on this device.</p>
                {kit.logoName && (
                  <button className="btn btn-ghost" type="button" onClick={clearLogo}>
                    Remove {kit.logoName}
                  </button>
                )}
                {logoError && <p className="logo-error">{logoError}</p>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="notes">6. Notes for your proof</label>
              <textarea
                id="notes"
                value={kit.notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Service area, offer details, print notes..."
              />
            </div>
          </form>

          <div style={{ display: 'grid', gap: 16 }}>
            <div className="builder-panel">
              <p className="kicker">Live preview</p>
              <h3 style={{ margin: '8px 0 14px' }}>{name}</h3>
              <LivePreviewSet
                name={name}
                logoUrl={kit.logoUrl}
                color={kit.accentColor}
                industry={kit.industry}
              />
            </div>
            <QuoteSummary />
          </div>
        </div>
      </div>
    </section>
  );
}
