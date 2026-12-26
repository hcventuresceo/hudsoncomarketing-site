import { ACCENT_COLORS, INDUSTRIES } from '../data/catalog';
import { useKit } from '../context/KitContext';
import { displayName, websiteError } from '../lib/kit';
import { LivePreviewSet } from './ProductMockups';
import { QuoteSummary } from './QuoteSummary';
import { Reveal } from './Reveal';
import { Link } from '../lib/router';
import { buildMailto, cartItemCount } from '../lib/kit';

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
    setQuoteOpen,
  } = useKit();

  const name = displayName(kit);
  const urlError = websiteError(kit.website);
  const accentId = ACCENT_COLORS.find((color) => color.value === kit.accentColor)?.id ?? 'gold';

  return (
    <section className="section section-ink" id="brand-builder">
      <div className="container">
        <p className="kicker">Brand Builder</p>
        <h2 className="section-title builder-title">Professional branding. Built in minutes.</h2>
        <p className="section-copy builder-lead">
          Enter your details, preview the kit, and send a quote request. Logo files stay in your browser.
        </p>

        <Reveal>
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

              <fieldset className="field field-plain">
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
                  aria-invalid={Boolean(urlError)}
                  aria-describedby={urlError ? 'website-error' : undefined}
                />
                {urlError && (
                  <p className="logo-error" id="website-error">
                    {urlError}
                  </p>
                )}
              </div>

              <fieldset className="field field-plain">
                <legend>4. Brand accent color</legend>
                <div className="color-row">
                  {ACCENT_COLORS.map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      className={`color-swatch accent-${color.id} ${kit.accentColor === color.value ? 'selected' : ''}`}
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
                      void uploadLogo(event.target.files?.[0] ?? null);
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

            <div className="builder-side">
              <div className={`builder-panel live-preview accent-${accentId}`}>
                <p className="kicker">Live preview</p>
                <h3 className="preview-name">{name}</h3>
                <LivePreviewSet
                  name={name}
                  logoUrl={kit.logoUrl}
                  color={kit.accentColor}
                  industry={kit.industry}
                  website={urlError ? '' : kit.website}
                />
              </div>
              <div className="builder-panel">
                <p className="kicker">Next step</p>
                <h3 className="preview-name">Add this kit or request a proof</h3>
                <p className="section-copy">
                  Brand assets can go to Stripe Checkout with these Brand Builder details attached. Custom proofs can also be emailed for review.
                </p>
                <div className="quote-actions">
                  <button className="btn btn-gold btn-block" type="button" onClick={() => setQuoteOpen(true)}>
                    {cartItemCount(kit) > 0 ? 'Open Kit Cart' : 'Open Kit Cart to add assets'}
                  </button>
                  <Link className="btn btn-outline-gold btn-block" to="/shop">
                    Choose brand assets
                  </Link>
                  <a className="btn btn-ghost btn-block" href={buildMailto(kit)}>
                    Request a custom proof
                  </a>
                </div>
              </div>
              <QuoteSummary />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
