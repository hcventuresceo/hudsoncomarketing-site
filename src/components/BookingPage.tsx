import { useEffect, useState } from 'react';
import { CONTACT } from '../data/catalog';
import { websiteError } from '../lib/kit';
import { trackCalendlyLoad, trackFormSubmission } from '../utils/analytics';

interface BookingPageProps {
  onBack: () => void;
}

export function BookingPage({ onBack }: BookingPageProps) {
  const [step, setStep] = useState<'form' | 'calendly'>('form');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    website: '',
    helpWith: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (step === 'calendly') {
      trackCalendlyLoad();
    }
  }, [step]);

  const bookingUrlError = websiteError(formData.website);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (bookingUrlError) return;
    trackFormSubmission('Booking Form');
    setStep('calendly');
  };

  if (step === 'calendly') {
    return (
      <div className="booking-page">
        <div className="container">
          <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); onBack(); }}>
            <img src="/logo.png" alt="Hudson & Co. crest" width={42} height={42} />
            <span className="brand-copy">
              <strong>HUDSON &amp; CO.</strong>
              <span>Growth Systems</span>
            </span>
          </a>
          <button className="btn btn-ghost" type="button" onClick={onBack} style={{ marginTop: 16 }}>
            ← Back to Home
          </button>
          <h1 className="section-title" style={{ margin: '24px 0 12px' }}>
            Thanks — book your call below.
          </h1>
          <p className="section-copy" style={{ marginBottom: 20 }}>
            Use the calendar to pick a time. You can also email {CONTACT.email}.
          </p>
          <iframe
            className="calendly-frame"
            src={CONTACT.calendly}
            title="Book a call"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container" style={{ maxWidth: 720 }}>
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); onBack(); }}>
          <img src="/logo.png" alt="Hudson & Co. crest" width={42} height={42} />
          <span className="brand-copy">
            <strong>HUDSON &amp; CO.</strong>
            <span>Growth Systems</span>
          </span>
        </a>
        <button className="btn btn-ghost" type="button" onClick={onBack} style={{ marginTop: 16 }}>
          ← Back to Home
        </button>
        <h1 className="section-title" style={{ margin: '24px 0 12px' }}>
          Book a Growth Systems call
        </h1>
        <p className="section-copy" style={{ marginBottom: 24 }}>
          Tell us a little about the business, then choose a time. This form stays on this page and
          does not send data to a third-party inbox.
        </p>
        <form className="booking-card" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="full-name">Full name *</label>
            <input
              id="full-name"
              required
              value={formData.fullName}
              onChange={(event) => setFormData((prev) => ({ ...prev, fullName: event.target.value }))}
              autoComplete="name"
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
              autoComplete="email"
            />
          </div>
          <div className="field">
            <label htmlFor="company">Business name *</label>
            <input
              id="company"
              required
              value={formData.companyName}
              onChange={(event) => setFormData((prev) => ({ ...prev, companyName: event.target.value }))}
              autoComplete="organization"
            />
          </div>
          <div className="field">
            <label htmlFor="booking-website">Website (optional)</label>
            <input
              id="booking-website"
              value={formData.website}
              onChange={(event) => setFormData((prev) => ({ ...prev, website: event.target.value }))}
              inputMode="url"
              autoComplete="url"
              aria-invalid={Boolean(bookingUrlError)}
            />
            {bookingUrlError && <p className="logo-error">{bookingUrlError}</p>}
          </div>
          <div className="field">
            <label htmlFor="help-with">What do you want help with? *</label>
            <select
              id="help-with"
              required
              value={formData.helpWith}
              onChange={(event) => setFormData((prev) => ({ ...prev, helpWith: event.target.value }))}
            >
              <option value="">Select one...</option>
              <option value="customers">I need more customers</option>
              <option value="branding">I need better branding</option>
              <option value="both">Both</option>
            </select>
          </div>
          <button className="btn btn-gold btn-block" type="submit">
            Continue to Book Call
          </button>
        </form>
      </div>
    </div>
  );
}
