# Sheel Store — Development Package (Preview)

This package contains a frontend (Next.js) preview and a backend (Express.js) stub to help you run a local copy of Sheel Store and continue development.

## What is included
- frontend/: Next.js app (pages: index, products) with Tailwind placeholder
- backend/: Express.js API exposing `/api/products`, admin endpoints, and supplier signup
- schema.sql: Postgres schema for products, suppliers, users, and orders
- .env.example: environment variables for DB and PSP keys
- README with setup steps and PSP integration notes

---

## Quick start (local)

### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill `DATABASE_URL` and `ADMIN_KEY` (and PSP keys if available)
4. `node index.js` (or use `nodemon`)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev` (opens on http://localhost:3000)

The frontend calls `/api/products` relative path — in production, set up a proxy or host together.

---

## Visa / PSP Integration (how to wire a real Visa checkout)
We included a **Visa-only** checkout plan as requested. You must choose a Payment Service Provider (PSP) that supports card payments (Visa/MasterCard) in Egypt. Common options:
- **Stripe** (supports Egypt via registration, or Stripe Connect for marketplaces in some regions) — developer-friendly, has SDKs.
- **PayTabs** (regional PSP used in MENA) — supports card checkout and local processing.
- **Paymob / Fawry / Accept / PayFort** — other providers used in Egypt/MENA.

### Recommended approach (safe, PCI-compliant)
1. Use a PSP's client-side SDK to collect card data (Stripe Elements, PayTabs JS, Paymob SDK). Never send raw card data to your server.
2. Your frontend will call your backend with an "intent" (create payment intent / token).
3. Your backend will call the PSP using the secret key to create a payment session or charge.
4. The PSP returns a session/token which the frontend completes (redirect or popup) to finish payment.
5. On successful payment, PSP will call your webhook endpoint (configure in PSP dashboard) to notify of payment result — implement `/api/webhooks/payment` to validate and update order status.

We included `.env.example` placeholders for Stripe keys. In `backend/index.js` you can add a route like:

```js
// Example using stripe
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
app.post('/api/create-payment-intent', async (req,res)=>{
  const { amount, orderId } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: 'egp',
    metadata: { orderId }
  });
  res.json({ clientSecret: paymentIntent.client_secret });
});
```

**Important:** For production, enable HTTPS and secure webhook secret verification.

---

## DB & API notes
- `schema.sql` contains the core tables.
- Admin endpoints in the backend are protected by a simple `ADMIN_KEY` header check in this preview — replace with proper auth (JWT / sessions).
- Supplier prices (`supplier_price`) MUST remain private. Only admin endpoints should return them.

---

## Next steps I can do for you (pick one or more)
1. Integrate a chosen PSP (Stripe/PayTabs/Paymob) end-to-end with test keys and webhook handlers.
2. Deploy backend + frontend to a host (DigitalOcean / Render / Vercel) and set up a Postgres instance.
3. Implement authentication (JWT + refresh tokens), supplier verification flow, and file uploads.
4. UI polish: implement full Tailwind config, fonts (Cairo / Poppins), responsive breakpoints, and final brand assets.

If you want, I can prepare a zip of this package and provide it for download, and then start (1) integrating PSP, (2) connecting the API to Postgres and implementing CRUD, and (3) performance improvements (SSR, image lazy-loading) — tell me to proceed and I'll attach the ZIP.
