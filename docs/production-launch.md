# Zaibi Tools: production launch runbook

Status: owner-approved account-only activation; verify the exact live version before claiming sign-in works. See account-only-operations.md for operational gates. The live public release has 15 free tools, static preview guides, planned USD 7.99/month and USD 59/year pricing, and a refund policy. The prior public support release had ASSETS only; the approved account-only activation adds the already-migrated dedicated production D1 binding and explicitly opts into Google login with verified secrets. Payments remain disabled. A failed or missing auth configuration fails closed.

## Gate 1: prepare the public approval material

- Owner confirmed actual test email receipt at support@zaibitools.com on 2026-12-28, after Cloudflare MX records appeared. Candidate publishes only the verified domain address in public pages. Verify these links after release; never publish the private forwarding mailbox.
- Verify public links: https://zaibitools.com/pricing, https://zaibitools.com/refund-policy, https://zaibitools.com/terms, https://zaibitools.com/privacy, https://zaibitools.com/bulk-image-processor and https://zaibitools.com/bulk-pdf-generator.
- Finish live account and website review in https://vendors.paddle.com/settings/website-approval. Use actual business details, not sample values. Confirm price IDs and account/domain approval; no payment links on the public site before approval.
- Follow [Paddle's go-live checklist](https://developer.paddle.com/build/go-live-checklist/). Approval is not assumed, and hosted checkout has separate approval.

## Gate 2: production auth, billing still off

Before toggling any production flag, obtain owner approval of the account/privacy disclosures, retention and deletion decisions in [the account-data review](account-data-review.md); update public About, Privacy, Terms, pricing, FAQ and guide/status copy to describe actual availability. Keep the file processing promise exactly scoped to selected tool files. Ensure the published support channel works. Document what happens to active accounts and subscriptions when users request deletion.

The approved account-only candidate excludes analytics from private routes and disables Worker observability pending verified redaction. Verify private pages do not load GA/Ahrefs scripts or leak account fields; check Cloudflare log exports without recording OAuth codes, state, or tokens. Preserve raw-head analytics on public pages unless the owner approves a different configuration.

### Create a separate D1 database (after authorization)

1. Cloudflare dashboard: Workers & Pages > D1 SQL Database. Create a new database named zaibi-auth-production, or use an existing empty, dedicated production database only after confirming ownership and purpose. Never reuse the all-zero local placeholder or copy local test rows.
2. Add the real database UUID to the default Worker wrangler.jsonc d1_databases array, binding DB, database_name zaibi-auth-production, migrations_dir migrations. Keep the local env block separate. Review and commit only the configuration with the non-secret database UUID.
3. From the original checkout, list and apply the four versioned SQL migrations to this exact approved production DB, not the local binding. The installed Wrangler command syntax is:

       npx wrangler d1 migrations list zaibi-auth-production --remote
       npx wrangler d1 migrations apply zaibi-auth-production --remote
       npx wrangler d1 migrations list zaibi-auth-production --remote

   Confirm the target UUID before mutation; verify no pending migrations and empty account/billing tables using aggregate counts only. Do not import dev or sandbox records. Use [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) and [CLI documentation](https://developers.cloudflare.com/d1/cli-commands/). Existing deployment credentials may not have D1 permission; an authorized account owner must provision the database if necessary.

### Prepare Google OAuth (production, never copy the pasted local secret)

1. Google Auth Platform: https://console.cloud.google.com/auth/clients. Create a separate Web application OAuth client; configure the real branding/app name, support contact, verified domain and consent screen. Use the minimum Google identity scopes.
2. Exact authorized redirect URI:

       https://zaibitools.com/api/auth/callback/google

   Authorized JavaScript origin, if required by the console: https://zaibitools.com (no trailing slash). The flow is server-side, not a browser-only OAuth flow. Follow [Google's web-server OAuth documentation](https://developers.google.com/identity/protocols/oauth2/web-server). Any necessary consent verification/publishing remains an owner task.
3. The tracked Wrangler production vars are the source of truth: ZAIBI_AUTH_MODE=production, BETTER_AUTH_URL=https://zaibitools.com, PRODUCTION_AUTH_ENABLED=true for the approved activation (false for rollback). Set the Google and Better Auth values as Worker secrets only, not plaintext vars. Ordinary Wrangler secret put deploys immediately; for preparing without changing active traffic, use a verified version-only operation with the installed Wrangler version. Do not upload the project dotenv wholesale. Keep the flag false in preparation or rollback; use true only for a reviewed, authorized account-only release. Never put secret values in source, build args, public browser variables, screenshots, chat or GitHub.

       BETTER_AUTH_URL=https://zaibitools.com
       PRODUCTION_AUTH_ENABLED=true
       GOOGLE_CLIENT_ID=<new-production-web-client-id>
       GOOGLE_CLIENT_SECRET=<new-production-web-client-secret>
       BETTER_AUTH_SECRET=<fresh-cryptographically-random-secret-at-least-32-bytes>

   SECRET fields are Worker secrets. No real values here. Rotate the development OAuth secret and sandbox API key previously used for testing. Keep all PADDLE_SANDBOX_* fields and local price IDs absent from production.
4. Candidate code accepts the exact production HTTPS origin only if ZAIBI_AUTH_MODE=production and PRODUCTION_AUTH_ENABLED=true and all required auth config and DB exist. The approved activation explicitly opts in; absent/unverified bindings continue to fail closed. The status-only navigation API exposes no identity, is no-store, and requires the request origin to match configured auth. The subsequent account-only release candidate defaults to production navigation checks; it can disable them in a build with non-secret NEXT_PUBLIC_PRODUCTION_AUTH_NAVIGATION=false. Actual account navigation is still gated by the server. Verify latency and traffic impact. The auth API only accepts the fixed Google callback and same-origin POST routes. No production billing path is implemented by this branch; the sandbox config fails closed outside local mode even when sandbox credentials are present. The webhook handler also requires the local configured URL origin, so a test relay must forward the request to that exact local URL with the unmodified signed body and header.
5. After disclosure, analytics, log, infrastructure and owner review gates pass, release the auth-only candidate using the approved main/Cloudflare build flow. Treat the activation as a public account-only rollout, with immediate owner smoke test: Google External/Testing does not enforce the tester list for basic email/profile/openid scopes. A private pilot requires separately verified access enforcement; a hidden navigation link or generic Version URL is not a private production-login test. Verify Google consent and callback, secure HttpOnly session cookie and logout, denial as Free, no sandbox checkout/webhook acceptance, all anonymous free tools and status-only account navigation. Do not claim Pro is purchasable.

## Gate 3: prepare and activate real billing separately

- The sandbox hosted checkout was tested locally. Live hosted checkout requires explicit [Paddle hosted checkout approval](https://developer.paddle.com/paddle-js/about/hosted-checkout/). Recommended production path: standard [Paddle overlay checkout](https://developer.paddle.com/build/checkout/build-overlay-checkout/) after owner approves the new checkout script. Add Paddle.js only on a dedicated checkout route, no analytics, with a public client-side token and no private key. Keep initial billing disabled.
- The server must create the transaction for the authenticated verified account, then pass its transaction ID to the checkout on an approved default payment link. See [default payment link](https://developer.paddle.com/build/transactions/default-payment-link/) and [transaction checkout](https://developer.paddle.com/build/transactions/pass-transaction-checkout/).
- Implement an explicit live billing gate, live API URL/key and live-only price IDs, live signing secret and exact portal host; assert no sandbox credential or test DB is accepted. Verify expected USD price and recurring interval before creating any checkout. The verified webhook is the only grant path. Reuse tested idempotency, stale-event/revocation protection, checkout customer/transaction association, locking and lifecycle logic. No activation via browser return or client role.
- Build the approved checkout, legal disclosures, retention/deletion process, account/billing portal, cancellation and refund paths. Test sandbox and production configuration separately (stub provider until sandbox end-to-end and live domain/account approval). Run monthly and annual checks, abandon, duplicate/out-of-order events, failure, renew, scheduled cancel, immediate cancellation, expiry, revoked access, portal isolation, no uploads, mobile and both workspaces.
- Only after actual provider verification, approved product/price, configured live signing destination, and owner approval, activate paid checkout with a rollback plan; follow the official checklist for an authorized live purchase and refund test. Do not make a real charge for testing without specific approval. Never store card details.

## Release safeguards and rollback

- Keep the existing publicly deployed Worker version active during preparation. Use a branch/PR, no direct main editing, no force push. No manual fallback deployment without explicit owner approval for that release.
- Validate default public build/preview: all 28 public routes/health/sitemap return 200, private account/workspaces redirect, access 401, navigation/auth/checkout/webhook fail closed, prices and refund are visible, no checkout or signup presented. Run local development and tests separately. Verify generated environment module is empty and scan package for configured secrets without printing them.
- Review the exact release commit, active Cloudflare version, actual bindings, migration state, private no-store responses, public HTML/static asset statuses, and public pages on desktop/mobile. Never point public Worker to local environment or use a secret-bearing artifact.
- If the no-payment auth release fails, disable PRODUCTION_AUTH_ENABLED explicitly in the tracked release configuration and roll back to the last known healthy public Worker version using the owner-approved deployment procedure. Preserve D1; do not delete accounts, billing history or migrations. For later live billing, independently disable new checkouts but keep verified event processing and existing customer support/portal responsibilities until reconciled.
