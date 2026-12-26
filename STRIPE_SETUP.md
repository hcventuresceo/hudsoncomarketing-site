# Stripe checkout setup

Brand-asset checkout stays in preview mode until a Stripe secret key is connected. The cart, quote email, and Book a Call flow still work without it.

## What Ryan needs to add

1. Open the Stripe Dashboard and copy a **secret** key:
   - Test mode: `sk_test_...`
   - Live mode: `sk_live_...`
2. In Vercel, open the project **Settings → Environment Variables**.
3. Add:
   - `STRIPE_SECRET_KEY` = the secret key
   - `APP_URL` = the public site origin, for example `https://www.hudsoncomarketing.com`
4. Redeploy so the serverless function can read the new values.

Never put the secret key in frontend code, `.env` files that get committed, or chat.

## What the checkout route does

`POST /api/checkout` accepts only product ids and quantities. Prices and product names come from `api/_catalog.ts`. If `STRIPE_SECRET_KEY` is missing, the route returns `503` with `STRIPE_NOT_CONFIGURED` and the cart offers an email or booking fallback.
