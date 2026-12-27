import { useMemo, useState, type FormEvent } from 'react';
import { CONTACT, INDUSTRIES, PACKAGES, type Industry } from '../data/catalog';
import { SEO } from '../components/SEO';
import { Faq } from '../components/Faq';
import { MARKETING_FAQ_IDS } from '../data/faq';
import { GoldCTA } from '../components/GoldCTA';
import { getPackage, resolvePlanParam } from '../lib/kit';
import { useRouter } from '../lib/router';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BookPage() {
  const { search } = useRouter();
  const initialPlan = resolvePlanParam(new URLSearchParams(search).get('plan'));
  const [plan, setPlan] = useState(initialPlan);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    industry: '' as Industry | '',
    notes: '',
  });

  const selected = getPackage(plan || null);
  const calendlyUrl = useMemo(() => {
    const url = new URL(CONTACT.calendly);
    if (form.name.trim()) url.searchParams.set('name', form.name.trim());
    if (form.email.trim()) url.searchParams.set('email', form.email.trim());
    return url.toString();
  }, [form.email, form.name]);

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name.';
    if (form.businessName.trim().length < 2) nextErrors.businessName = 'Enter the business name.';
    if (form.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Enter a 10-digit phone number.';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Enter a valid email.';
    if (!form.industry) nextErrors.industry = 'Choose an industry.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Book a Call | Hudson & Co. Growth Systems"
        description="Book a call with Hudson & Co. and share a short pre-call intake for your local service business."
        path="/book"
      />
      <section className="section section-ink page-hero">
        <div className="container">
          <h1 className="section-title">Tell us about the business, then pick a time.</h1>
          <p className="section-copy">
            Marketing packages start here. Brand assets can still be checked out separately from the Kit Cart.
          </p>

          <div className="book-layout">
          {!submitted ? (
            <form className="booking-card" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="book-name">Name *</label>
                <input id="book-name" value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" />
                {errors.name && <p className="logo-error">{errors.name}</p>}
              </div>
              <div className="field">
                <label htmlFor="book-business">Business name *</label>
                <input
                  id="book-business"
                  value={form.businessName}
                  onChange={(event) => update('businessName', event.target.value)}
                  autoComplete="organization"
                />
                {errors.businessName && <p className="logo-error">{errors.businessName}</p>}
              </div>
              <div className="field">
                <label htmlFor="book-phone">Phone *</label>
                <input
                  id="book-phone"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  inputMode="tel"
                  autoComplete="tel"
                />
                {errors.phone && <p className="logo-error">{errors.phone}</p>}
              </div>
              <div className="field">
                <label htmlFor="book-email">Email *</label>
                <input
                  id="book-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  autoComplete="email"
                />
                {errors.email && <p className="logo-error">{errors.email}</p>}
              </div>
              <div className="field">
                <label htmlFor="book-industry">Industry / trade *</label>
                <select
                  id="book-industry"
                  value={form.industry}
                  onChange={(event) => update('industry', event.target.value)}
                >
                  <option value="">Select one...</option>
                  {INDUSTRIES.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
                {errors.industry && <p className="logo-error">{errors.industry}</p>}
              </div>
              <div className="field">
                <label htmlFor="book-plan">Selected plan</label>
                <select id="book-plan" value={plan} onChange={(event) => setPlan(event.target.value as typeof plan)}>
                  <option value="">Not sure yet</option>
                  {PACKAGES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                {selected && <p className="section-copy">{selected.blurb}</p>}
              </div>
              <div className="field">
                <label htmlFor="book-notes">Notes</label>
                <textarea id="book-notes" value={form.notes} onChange={(event) => update('notes', event.target.value)} />
              </div>
              <button className="btn btn-gold btn-block" type="submit">
                Continue to scheduling
              </button>
            </form>
          ) : (
            <div className="booking-card">
              <h2 className="section-title">Pick a time with Ryan.</h2>
              <p className="section-copy">
                {selected ? `Plan noted: ${selected.name}. ` : 'No plan selected yet. '}
                Use the calendar below, or email {CONTACT.email} if the calendar does not load.
              </p>
              <a className="btn btn-gold" href={calendlyUrl} target="_blank" rel="noopener noreferrer">
                Open Calendly
              </a>
              <iframe className="calendly-frame" src={calendlyUrl} title="Book a call" />
            </div>
          )}
          <aside className="book-panel">
            <h2>What happens on the call</h2>
            <p>We review five primary areas of your business:</p>
            <ul>
              <li>Your services and target customers.</li>
              <li>Your existing website and digital presence.</li>
              <li>Your local visibility and online reputation.</li>
              <li>Your current branding and marketing materials.</li>
              <li>Your customer acquisition process.</li>
            </ul>
            <p>From there, we identify what is missing, what can be improved, and which systems should be implemented first.</p>
            <p>Your implementation timeline is established during onboarding based on the scope of work, account access, and required approvals.</p>
          </aside>
          </div>
        </div>
      </section>
      <Faq ids={MARKETING_FAQ_IDS} />
      <GoldCTA />
    </>
  );
}
