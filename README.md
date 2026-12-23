# LOOP — public video + advertising platform starter

This is a Next.js starter for the LOOP business model:
- Viewers and creators can discover video content.
- Advertisers can submit campaigns.
- LOOP can later share verified advertising revenue with eligible creators.

## Important status

This is a **starter project, not a launched or production-ready service**. The homepage and page layouts are implemented. Sign-up/login and campaign forms are intentionally demo-only until backend, payment, video, moderation and legal setup is completed. No money is collected and no creator payouts are made by this starter.

## Run locally

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Create a Supabase project and fill in the public URL and anon key.
4. In Supabase SQL Editor, review and run `supabase/schema.sql`.
5. Run:
   ```bash
   npm install
   npm run dev
   ```
6. Open http://localhost:3000.

## Services to configure

### Supabase
- Enable email authentication and configure email confirmation.
- Configure redirect URLs for localhost and your production domain.
- Run and review the SQL schema.
- Add secure profile creation on auth signup.
- Keep the service-role key server-only. Never expose it as `NEXT_PUBLIC_*`.

### Cloudflare Stream
- Create a Stream account.
- Use a server-side endpoint to create authenticated, one-time direct-upload URLs.
- Save the returned Stream UID against the video or campaign.
- Use signed playback URLs or suitable access controls where needed.
- Verify webhooks before changing video status to published.
- Add file size, duration, format and content moderation checks.

### Razorpay
- Create a merchant account and complete business/KYC onboarding.
- Create orders only on the server.
- Verify checkout signatures on the server.
- Verify webhook signatures using the raw request body.
- Never trust a browser success message as proof of payment.
- Configure refunds, invoices, taxes and dispute handling before campaigns go live.

## Revenue model

A safer starting model:
1. Advertiser prepays a campaign budget.
2. LOOP retains a disclosed platform/operations share.
3. A defined creator pool is calculated from eligible, verified ad events.
4. Fraud checks, refunds, chargebacks, minimum thresholds and tax rules are applied.
5. Creator payout requests are reviewed and paid through a supported provider.

Do not promise a fixed creator rate or earnings until unit economics and legal/tax review are complete. The SQL tables are only a data model; no revenue calculation or payout transfer is implemented.

## Before public launch

- Implement real Supabase Auth, account verification and role management.
- Build server-side video upload and playback workflows.
- Build campaign review, payment orders, verified webhooks and reporting.
- Add creator analytics and payout review.
- Add ad disclosure, frequency caps, targeting consent and invalid-traffic detection.
- Add reporting, blocking, moderation queues and appeals.
- Publish Terms, Privacy Policy, Community Guidelines, Copyright policy, Advertiser terms and Creator monetization terms.
- Review Indian company, consumer, privacy, advertising, GST, income-tax and payment-provider requirements with qualified professionals.
- Add backups, monitoring, rate limits, abuse prevention and incident response.

## Deployment

Deploy the repository to Vercel, add all production environment variables, configure Supabase Auth redirect URLs and your custom domain, then test the complete flow before inviting the public.
