# NayaData

A Ghana-focused digital services platform starter for data bundles, airtime, WASSCE/BECE vouchers, customer accounts, agent roles, Paystack wallet funding and a PostgreSQL data model.

## Start here
Read **[DEPLOYMENT.md](DEPLOYMENT.md)** for the GitHub + Render deployment walkthrough. The repository includes `render.yaml` for a Render Blueprint deployment.

## Important scope and safety notes
This is a deployable starter foundation, not a finished production reseller operation:
- Seed catalogue prices are illustrative placeholders. Replace them with verified supplier costs and approved retail/agent prices before sales.
- The supplier adapter intentionally refuses to send requests until official supplier API documentation is supplied.
- Order creation currently creates a pending order only. It does not charge the customer or deliver a service.
- Paystack wallet funding has server-side initialization and signed webhook verification. Test with Paystack test keys before live mode.
- Full admin screens, agent approval, product/price management, checkout/fulfilment state machine, refunds, withdrawals and production audit policies remain to be completed.
- Do not take customer payments for services until the full payment-to-delivery/refund flow has been completed and tested.

## Local setup
Requirements: Node.js 20+ and PostgreSQL.

```bash
npm install
cp .env.example .env
# Fill DATABASE_URL, APP_URL, AUTH_SECRET and Paystack values
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open http://localhost:3000.

## Deployment
See [DEPLOYMENT.md](DEPLOYMENT.md). Never commit `.env` or production credentials.
