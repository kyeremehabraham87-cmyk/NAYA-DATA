# NayaData deployment checklist (GitHub + Render)

This package is a starter foundation. Follow this checklist to publish the current application.

## 1. Extract and create GitHub repository
1. Download and extract `nayadata-github-render-starter.zip`.
2. Open the extracted `nayadata` folder.
3. Create a new **private** GitHub repository named `nayadata`.
4. Upload the contents of the folder (the files inside `nayadata`, not an extra enclosing folder).
5. Confirm that `package.json`, `prisma/`, `src/`, and `render.yaml` are at the repository root.
6. Do not upload `.env`, passwords, Paystack secret keys, supplier credentials, or production database passwords.

If using Git locally:
```bash
git init
git add .
git commit -m "Initial NayaData application"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/nayadata.git
git push -u origin main
```

## 2. Create the Render services
1. Sign in to Render.
2. Choose **New → Blueprint** and connect the private GitHub repository.
3. Render reads `render.yaml` and proposes a PostgreSQL database and web service.
4. Review the plan and region, then apply the Blueprint.
5. Wait for the first build to complete.

The Blueprint uses a small paid database and web-service plan. Render pricing and plan availability can change; review the current price shown in your Render account before confirming. If you choose a different database/service plan, adjust it in Render.

## 3. Set environment variables
In Render → NayaData web service → Environment, set:

- `APP_URL`: the exact HTTPS URL Render assigned to the service, e.g. `https://YOUR-SERVICE.onrender.com`
- `PAYSTACK_PUBLIC_KEY`: your Paystack public key
- `PAYSTACK_SECRET_KEY`: your Paystack secret key
- `SUPPLIER_API_BASE_URL`: leave blank until supplier documentation is reviewed
- `SUPPLIER_API_KEY`: leave blank until supplier documentation is reviewed
- `SUPPLIER_API_SECRET`: leave blank until supplier documentation is reviewed

`DATABASE_URL` and `AUTH_SECRET` are created by the Blueprint. Do not overwrite them unless you know why.

Never place secret values in GitHub, frontend code, screenshots, or chat messages. Use Render's private environment settings. Do not prefix secret values with `NEXT_PUBLIC_`.

## 4. Configure Paystack webhook
In your Paystack dashboard, configure the webhook URL as:

`https://YOUR-SERVICE.onrender.com/api/payments/webhook`

Use the actual Render service URL. Test with Paystack test keys first. The webhook handler verifies the Paystack signature and independently verifies the transaction before crediting the wallet.

## 5. Initialize the database and sample catalogue
The service start command runs:
```bash
npx prisma db push && npm start
```
This creates/updates the schema when the service starts. To add the sample catalogue once, open Render Shell for the web service and run:
```bash
npm run db:seed
```

**Important:** Seed products contain illustrative placeholder prices and are not real supplier offers. Do not accept customer orders using those prices. Update or deactivate them before any public sales.

## 6. Test before sharing the site
- Open the Render URL over HTTPS.
- Register a test customer.
- Sign out and sign back in.
- Check that the dashboard loads.
- Confirm the database has created the user and wallet.
- Test Paystack in test mode with a small test transaction.
- Confirm the wallet is credited once, even if the webhook is retried.
- Check Render logs for errors.

## 7. What is not live yet
This codebase is not a complete production reseller platform. Specifically:
- The supplier adapter is intentionally disabled until the real supplier API documentation is supplied.
- Order creation currently creates a pending order; it does not charge or deliver a product.
- Full admin screens, agent approval and management, price management, agent commissions, withdrawals, refunds, support tools and complete customer checkout still need implementation.
- No real WASSCE/BECE voucher stock or supplier delivery is configured.
- The sample prices must be replaced with verified supplier prices.
- Before launch, add rate limiting, robust monitoring, backups, formal Prisma migrations, privacy/terms/refund policies and full end-to-end testing.

Do not advertise or take payment for services until payment, fulfilment, failure handling and refunds have been tested end-to-end.

## 8. Updating the site
After connecting the GitHub repository, push changes to the configured branch (normally `main`). Render will build and deploy the new commit automatically.

## 9. Custom domain
After the site works on the Render URL:
1. Add your domain in Render → Settings → Custom Domains.
2. Follow the DNS records Render provides at your domain registrar.
3. Wait for DNS and TLS certificate provisioning.
4. Update `APP_URL` and the Paystack webhook URL to the final HTTPS domain.
