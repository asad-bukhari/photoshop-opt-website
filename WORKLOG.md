# WORKLOG.md

Newest entries go at the top. Keep the project snapshot and deployment log current.

---
## 2027-01-01 - Finish remote branch integration

Status: TESTED on chore/finish-branch-integration. Owner approved integration and remote cleanup.
Goal: account for ten remaining branch tips, including the cleaned PR 56.
Plan: inspect unique commits, merge release records, resolve guide and navigation conflicts against current production code, recover missing README and IMPROVE guidance. Check ancestry, excluded state, whitespace and final paths before PR merge. Delete only exact remote tips confirmed in main.

Changes: integrated all ten tips, including the sandbox fix through the navigation branch. Retained production origin checks and tests, updated README navigation guidance, kept all 30 original backlog items with their current status and integrated mobile reliability checks. Preserved the cleanup record without duplicate deployment notes.
Checks: no unmerged remote tips against integration HEAD. git diff origin/main HEAD --check PASS. Only README.md, IMPROVE.md and WORKLOG.md differ. Unique commit credential-pattern scan returned zero matches. Old artifact commit 8450550 is outside ancestry. Dev, typecheck, unit tests, build, preview and manual UI checks NOT RUN because the final diff is documentation only. Remote deletion and deployment verification follow merge.

## 2027-01-01 - Remote branch cleanup and draft PR 56

Status: TESTED on chore/remote-branch-cleanup.
Goal: retire remote branches whose tips are ancestors of main and remove generated files from draft PR 56.
Plan: verify branch tips against dce12ac, check open PR dependencies, preserve unmerged work and local copies, then check remote refs and the draft diff. Stacked PRs 46 through 51 already have their commits in main. Removing their branches may close those PRs.

Changes: removed 17 remote branches after checking each exact tip against main. PRs 46 through 51 no longer appear in the open list. Prepared draft PR 56 from dce12ac with only this log update. PR 57 already incorporated the release notes. Local files and unmerged branches retained.
Checks: 11 remote heads remaining, only main in the merged list. No generated output, SQLite or bundle paths in the clean base. git diff --check PASS. Runtime tests, build, preview, dev and manual UI checks NOT RUN because only Git refs and documentation changed. Deployment not requested.
Follow-up: historical GitHub caches or other clones may retain the old commit. Avoid pushing the old local branch.

## 2027-01-01 - Reconcile outstanding GitHub branches

Status: TESTED on chore/clean-branch-integration. Owner approved conflict resolution and merge.
Goal and plan: reconcile release evidence in WORKLOG.md and IMPROVE.md, preserve the current guides, production login and sandbox safeguards, and ignore generated state in .gitignore. Exclude the artifact commit and its ancestry from the integration. Check changed paths, history, whitespace and sensitive patterns before merging. Avoid stale account behavior and duplicate backlog items.

---
Changes: consolidated outstanding release notes and follow-ups by content. Current main already contains the guide entry, Paddle approval verification, hosted checkout tests and production-aware navigation. Kept those versions. Excluded 8450550, including local state, logs and the repository bundle. Untracked 91 older generated files while retaining local copies. No history rewrite.
Checks: git diff HEAD --check PASS. Ignore checks PASS for generated Worker, SQLite cache and bundle. Verified all 91 paths still exist locally. Credential-pattern check on updated docs PASS. Typecheck, test, build, dev, preview and manual checks NOT RUN because only docs, Git exclusions and previously generated outputs changed. No app source, assets under public, or build configuration changed.
Follow-up: verify remote integration and deployment separately. The original draft branch still contains generated files.

## 2026-12-28 - Paddle production billing handoff (pending)

Status: PLANNED / HANDOFF TO CODEX. Production Google accounts are LIVE and owner-tested. REAL PAYMENTS ARE OFF. Do not activate them until separate owner approval and verified Paddle live prerequisites. This is the next implementation plan, not evidence of completed billing work.

Project: D:\code\own\own-optimization-photoshop; GitHub https://github.com/asad-bukhari/photoshop-opt-website; live https://zaibitools.com. Continue the existing Next.js 16 + OpenNext + Cloudflare Workers + D1 + Better Auth project; do not start another project.

### Current verified baseline

- PR #55 merged into main at 7a70c91b578c38bacfe8967fa74d3ee439d2cd5f; released Worker version b5ff88df-8647-4081-9c3c-08b0ced989ad at 100% traffic. Confirm current main and active version before changes. Draft documentation PR #56 contains the account launch verification and this handoff; if beginning a fresh branch from main, explicitly read the handoff from PR #56 or the docs/account-release-verification branch first.
- Owner tested production Google sign-in, Free account display and sign-out navigation. D1 had one linked user/account and no paid subscription, entitlement or billing event. 149 unit tests, typecheck, packaged preview (40/40), live 39/39 routes, Google redirect/state-cookie and foreign-origin checks passed. Actual session-cookie attributes, replay, separate signed-in workspace denial and visual mobile/desktop were not independently verified.
- Dedicated production D1 zaibi-auth-production (UUID 1c8d6d1b-518a-4583-a0d3-4be3fc442b40) already has all four migrations. Preserve existing accounts and sessions. No reset, recreation, sandbox import or unnecessary migration. Migration-only token is not a runtime credential; owner should revoke it when no longer needed.
- All 15 free tools are anonymous; one planned Pro membership unlocks Bulk PDF Generator and Bulk Image Processor. Proposed public/catalog prices: USD 7.99 monthly, USD 59 yearly. Existing free and public pages, privacy controls, support@zaibitools.com, Pricing, Terms and Refund Policy must remain healthy.
- Local Paddle sandbox checkout, verified webhook, Pro entitlement and account/navigation were tested; hosted checkout format and flicker fixes are included in main. No production Paddle credentials, live checkout, paid subscriptions or live webhook processing are enabled. Live account was created but verification/domain approval status is NOT confirmed; check actual live dashboard instead of assuming.

### Phase 1 - Verify provider and audit existing code

1. Read AGENTS.md, CLAUDE.md, README.md, WORKLOG.md, docs/production-launch.md and docs/account-only-operations.md; inspect package.json, wrangler.jsonc, lib/auth, lib/billing, app/api/billing, account UI and migrations. Check Git status/stashes and origin/main; preserve user changes and generated .open-next/.wrangler files and release bundle. Create feature/paddle-live-billing from current main, never edit or commit directly to main. Update WORKLOG with the implementation plan, exact files, risks and tests before coding.
2. Confirm Paddle live onboarding and website/domain review status, required business/identity verification, payout setup, approved default payment link, catalog product/recurring prices, live API key and notification destination. Review existing live resources to avoid duplicates; owner handles identity documents, approvals and required consent. Public login is now available but is not a general requirement just to submit domain review.
   - Live dashboard: https://vendors.paddle.com/
   - Website approval: https://vendors.paddle.com/settings/website-approval
   - Go-live checklist: https://developer.paddle.com/build/go-live-checklist/
   - Domain review: https://www.paddle.com/help/start/account-verification/what-is-domain-verification
3. Verify approved catalog pricing and feature limits, provider's current requirements for checkout, merchant-of-record language, refunds, cancellation and support; obtain owner approval for new third-party scripts, policy changes and external provider actions. Do not create live resources or contact Paddle without authorized scope.

### Phase 2 - Implement separated production billing (disabled by default)

1. Reuse tested billing and entitlement logic, D1 schema, current account navigation and tool boundaries. Add a dedicated explicit production billing flag (false by default), exact production origin, live API base URL, live-only credentials and price IDs. Keep local sandbox and production runtime strictly separate. Production auth remains enabled and unchanged. No sandbox keys, local price IDs or test database in production.
2. Prefer standard Paddle overlay checkout on a dedicated checkout route after approval for Paddle.js (https://developer.paddle.com/build/checkout/build-overlay-checkout/). Hosted checkout requires separate approval; do not reuse sandbox hosted links in production. Server creates the authenticated user's transaction; validate configured catalog price/interval/currency and provider customer/transaction IDs. Pass transaction ID to Paddle checkout, do not trust caller-supplied account roles, browser redirects or client-side state for access. Use actual approved default payment link.
3. Verify signed live webhook requests using raw body and the correct live secret, exact endpoint/origin and idempotent event IDs. Preserve stale/out-of-order protection, explicit revocation precedence and checkout locks. Verify completion, recurring renewal, cancellation at period end, immediate cancellation, expiry, payment failures and refunds/adjustments as relevant. Only verified provider events plus approved server reconciliation can modify paid entitlement. Keep catalog validation strong even for legitimate provider-verified discounts; do not grant access from a client redirect.
4. Show account plan and status, monthly/annual checkout, cancellation/management via authenticated customer's Paddle portal, and both Pro editor links only when entitled. Maintain signed-in Free denial and anonymous free-tool use. Keep all tool files processed locally; do not store card data, files or unnecessary personal information.
5. Worker secrets only: live API key and webhook signing secret; live public client-side token only on checkout route. Use names agreed in code and documentation. Never print credentials, paste them into chat, commit dotenv, expose them in logs or bundle them. Preserve current Google runtime secrets. No blanket env upload. Use ignored staging entries if owner chooses; separate deployment and D1 credentials. Rotate the earlier exposed sandbox/test credentials after testing, with owner approval.

### Phase 3 - Tests and release gates

- Run npm run typecheck, npm run test, npm run dev and changed route checks; npm run build, npm run preview. Follow existing OpenNext packaging instructions: scripts/static-pages.mjs after OpenNext build; keep DNS/IPv6 flags. Test mobile and desktop; record NOT RUN for unverified checks. Scan generated env/bundle for secrets without printing values, verify public raw-head analytics remain on public routes and private pages exclude analytics with no-store/referrer controls.
- Exercise sandbox/local or verified fixtures first: monthly/annual, wrong prices and mismatched accounts, duplicate/stale events, invalid signature, revoked access, renewal, abandonment, lock, failed payment, cancellation/expiry, isolated billing portal, Free/Pro gates, both workspaces, Google sign-in/out, all public free tools, no file uploads, no real charges. Test prod billing gate off and mixed/sandbox configuration fails closed. No destructive database operation.
- Review live configuration only after actual account/domain approval and explicit owner approval; publish and verify correct policies and support. Do not enable checkout while Paddle is unverified.
- Prefer the official go-live checklist's private, short-lived 100% discount for separately approved live verification: owner personally completes real zero-total checkout; check real transaction, signed notification, authentic Free-to-Pro entitlement, lifecycle transitions, then immediately cancel the test subscription and archive the discount. Prevent repeat use/renewal; do not expose discount publicly. This does not verify nonzero charge/settlement/payout. No real charge or refund without separate owner approval.
- Create feature PR with exact verified results; approval before merge. Prefer main-triggered Cloudflare Workers Builds, with manual deploy only when owner approves that release. Verify actual active version/traffic, bindings by name, public and authenticated behavior. Keep a rollback that disables new checkout while preserving D1, account auth, subscription history and required verified event processing; never delete production records as a rollback.

Next action for Codex: audit existing billing implementation and check live Paddle dashboard verification/domain status with the owner. Then implement reversible local preparation only. Do not change production Google login, turn paid checkout on or claim live billing works until verified and approved.

---
## 2026-12-28 - Production Google accounts deployed

Status: DEPLOYED and owner confirmed production Google sign-in, Free display and navigation change on sign-out. Payments remain disabled.
Branch: docs/account-release-verification, from merged main 7a70c91.
Plan: record exact deployed version and test outcomes only; no application or runtime changes.

- Owner supplied production OAuth credential entries in ignored local env, format and separate local credentials verified. Three auth secrets saved as encrypted Worker secret bindings in staged version b5ff88df-8647-4081-9c3c-08b0ced989ad using a protected temporary JSON containing only those three (deleted by helper on exit); no existing dotenv uploaded and no D1 migration token bound. Staged version metadata verified exact DB, production mode/origin/true flag, three secret_text bindings, ASSETS and no Paddle bindings. Previous version remained 100% active during upload.
- Source 3dd19e079a1fbaf5c6aaf41b04f969622ec4debb, staged tag 3dd19e079a1f. PR #55 merged as 7a70c91b578c38bacfe8967fa74d3ee439d2cd5f; merged tree da7c05f51cdfa9271d2b5f5b0727ed511091cbe4 matched audited source. No automatic check run observed; owner explicitly requested manual deployment. wrangler versions deploy b5ff88df-8647-4081-9c3c-08b0ced989ad@100% succeeded; Cloudflare active traffic and binding names verified. Script settings: no observability object returned, Logpush false, zero tail consumers. Config explicitly disables Worker observability; no claim of zero provider retention.
- Windows live smoke 39/39 public/private/billing checks, including 26 static public pages with support mailto, raw head Ahrefs and GA; 28 public routes/health/sitemap 200; sign-in and sign-out 200 with private CSP/no-referrer/no-store and no external analytics scripts; account/workspaces 307, pro/access and signed-out account/navigation 401, monthly/annual/portal/webhook 503. Google POST initiation 200; exact HTTPS Google redirect and callback with only default identity scopes and Secure/HttpOnly/SameSite=Lax state-cookie attributes confirmed without following redirect or logging value. Foreign Origin POST denied 403. WSL and Python live checks stopped when network stalled; Windows checks succeeded.
- Post-activation aggregate production check: one user, one linked account and one session, zero subscriptions/entitlements/billing events. Owner confirmed the live Free account UI and sign-out navigation change. In a later aggregate check D1 contained one user/account, one unexpired session created after the final test request, and zero subscriptions/entitlements/billing events; the previously observed session no longer remained. A renewed session is present, so do not claim all sessions are zero or replay was tested. Migration-only token verified active with no expiry returned; retire it with owner approval after final authorized checks. Actual session-cookie attributes, separate signed-in workspace denial, session replay and mobile/desktop visual checks were not independently verified. Existing D1 kept intact. User informed that login was deployed and asked to test. No live Paddle configuration or payment activation.

## 2026-12-28 - Activate production Google accounts only (owner approved)

Status: TESTED; activation package ready for version staging. No real payment activation.
Branch: feature/production-google-login, draft PR #55 from main 5e3a8d3.

Owner confirmed fresh production OAuth client values saved in ignored local env. Checked format and distinctness from local test credentials; confirmed existing deployment token differs from D1 token and public Worker version a811f566 is still 100% active, ASSETS only. Owner explicitly approved storing the three auth secrets, public account-only activation, merge and manual fallback if automatic deployment does not complete.

Plan:
1. Set tracked production PRODUCTION_AUTH_ENABLED=true; keep local mode and isolated local DB, no Paddle settings. Run full tests, typecheck, build and Worker preview with no production credentials in bundle. Verify fail-closed without proper secret bindings; check public routes, private headers and no payment checkout.
2. Stage the exact audited Worker version with only GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and fresh random BETTER_AUTH_SECRET via encrypted Worker secrets. Do not bundle or upload the existing dotenv file; no changes to active traffic during version staging. Verify the staged version metadata and active prior traffic.
3. Commit intended changes, push, mark PR #55 ready and merge only the verified head. Check automatic build/deployment; if not completed and working, deploy the exact staged version with owner-approved fallback. Verify active traffic and bindings by name; keep rollback to known public-only version. No real payments.
4. Verify public routes, signed-out Google sign-in availability and correct Google redirect without following it, cookie attributes without exposing values, no checkout, anonymous tools and private pages. Owner performs actual sign-in and sign-out at exact live domain; verify Free status, navigation and Pro denial. Record exact outcomes and any unverified checks.
Checks:
- 149 Vitest tests in 25 files and TypeScript passed with production flag true. OpenNext/Next production build and static packaging completed.
- Auth-on configuration preview without the proper production secrets: all 40 expected responses passed; public routes/health/sitemap healthy, analytics tags preserved on public pages, no private analytics and CSP/no-referrer/no-store, auth and payment gates failed closed. Dry run 10102.39 KiB / gzip 2174.18 KiB, dedicated DB and ASSETS, production mode, exact origin, true flag. Scanned 99 files: zero configured values or credential patterns, zero Gmail addresses in public HTML, all 26 support links, empty generated env module.
- Real production OAuth, browser desktop/mobile and owner Free/sign-out checks pending; no credentials embedded in the compiled package. Local visual tooling timed out during the prior candidate. Prior dev route checks apply to the same source code; activation config retested in packaged Worker preview.

---
## 2026-12-28 - Account-only production login preparation (owner approved)

Status: TESTED; account-only candidate prepared, production login and real payments remain disabled until verified and approved release.
Branch: feature/production-google-login from deployed main 5e3a8d3.

Previous release result:
- PR #54 merged at 5e3a8d3; owner authorized this specific manual fallback after CF automatic rollout was not observed. Audited exact tree matched main, CF CLI rate-limited and retried, uploaded 33 assets and deployed version a811f566-168a-45a6-bd29-a313cd52d485. API confirmed 100% active traffic and ASSETS only. Windows live smoke: 38/38 expected responses, all 26 public HTML pages include verified support mailto, 28 public routes 200; private gateways fail closed as tested. No real auth/billing enabled. Redundant WSL live test cancelled after Windows verification.
- Owner requested Google login enabled, supplied dedicated D1 UUID 1c8d6d1b-518a-4583-a0d3-4be3fc442b40, and approved account-only privacy preparation. Existing deployment token cannot access D1 (401), browser control timed out. Owner requested to securely add separate scoped D1 token to ignored .env; no secret in source or chat.

Goal:
- Optional Google sign-in and account page only, 15 free tools still free without account, all Pro purchases/checkout/webhook disabled. Dedicated production DB and new Google OAuth credentials, no copied test data.
- Protect private route account data: omit GA and Ahrefs tags on private paths, retain public raw head tags, add restrictive private route CSP and no-referrer/no-store; turn Worker observability off until production log redaction is supported and verified. No new dependencies/scripts. Continue native document navigation. Verify public static assets and private headers.
- Update factual Privacy, Terms, FAQ/pricing and related account status copy to distinguish free accounts from unavailable subscriptions. Owner approved retention while needed and verified deletion requests via support. Describe D1 account fields, session records, Google identity, browser-file processing and support; no unsupported legal guarantees. Draft secure manual request/deletion and expired-session review procedure. No destructive deletion of actual data.

Plan:
1. Verify exact new database name and UUID with scoped D1 token; inspect/migrate via Wrangler versioned migrations in order, verify zero existing user/billing rows and no pending migrations. If token unavailable, leave pending.
2. Add production D1 binding and exact origin to default config with activation flag false until schema, fresh Google client, secret storage, disclosure and analytics/log controls verified. Keep local sandbox separate, no provider keys in compiled env.
3. Implement path-based public-only analytics and private response CSP; default account navigation enabled for this auth-release candidate only, real server login still gated. Preserve prior public behavior and account checks. Update privacy/terms/contact text with approved data practices.
4. Typecheck/test, dev and default Worker preview (all public HTML and prices; private raw HTML no external analytics; no-referrer/CSP; provider disabled; local auth checks preserved). Check actual browser where available, generated package secrets and D1 binding. Use signed-out and synthetic local data only until production OAuth configured.
5. Owner configures new Google Web client and Worker secret bindings directly (never paste secret). Only toggle production login after verified database and disclosure release plus owner approval. Test real login with owner before broader use; checkout/webhooks 503 and both Pro workspaces deny Free. No real payment activation.
Checks completed:
- Full Vitest: 149 tests passed in 25 files; final focused 4 tests and typecheck passed after no-referrer update.
- Default dev route smoke initially 39/40 because the disabled sign-out was expected to return 200; separately verified its intended 307 to /sign-in with private headers and no analytics. Corrected expectation. All 26 public raw HTML pages retained Ahrefs in head, GA and support; private routes did not contain analytics.
- OpenNext build and Worker preview succeeded. 40/40 expected responses: all 28 public/health/sitemap 200; sign-in 200 disabled; account/workspaces/sign-out 307; pro access 401; navigation and auth/billing POSTs 503. Five private route responses excluded analytics and included CSP, no-referrer and no-store. 26 public pages retained support and raw head Ahrefs/GA.
- Wrangler dry-run: 10102.39 KiB / gzip 2174.17 KiB; DB bound to dedicated production UUID, ASSETS, tracked production mode and exact HTTPS URL, activation flag false. 99 package/asset files scanned: zero configured-value or credential-pattern matches, zero Gmail addresses in public HTML, support mailto in 26 pages, generated environment module empty. No production changes during tests.
- On Dec 28 desktop reconnect, preview and audit logs confirmed completion. Installed Better Auth Google provider defaults to email, profile and openid; normal sign-in UI requests no additional scopes. Wrangler 4.155.0 supports versions secret put. Tracked nonsecret runtime vars are the source of truth; do not rely on dashboard-only activation or Google Testing as a private allowlist.
- Visual desktop/mobile checks NOT RUN (local browser control timed out); production Google callback, D1 migrations, credentials, real Free account and sign-out still pending. No provider or live payment changes. Scoped migration token and new production OAuth values were not present in ignored local env at reconnect.
- Dec 28 20:19 PKT: owner saved the scoped migration token in ignored local env; Cloudflare API verified the exact dedicated DB name/UUID and zero pre-existing application tables (only Cloudflare internal metadata). Wrangler remote list showed four pending migrations; all four applied successfully against the exact UUID. Second remote list returned no migrations to apply. Ten application tables (user, session, account, verification, subscription, entitlement, paddle_customer, paddle_checkout, paddle_event, checkout_lock) all verified zero rows. No copied test records, no live Worker deployment, no payment activation. Fresh production Google client/credentials still pending.

---

## 2026-12-28 - Production launch preparation (owner approved)

Status: TESTED; candidate release, public signup and real payments stay disabled.
Branch: feature/production-launch-preparation, from origin/main (876ce5d).

Goal:
- Bring the tested sandbox checkout and account navigation fixes forward without regressing the public pricing, refund or free tools.
- Prepare explicit production Google auth configuration for the exact HTTPS origin, disabled until a separately approved launch. Prevent mixed sandbox/production credentials and prevent sandbox checkout or webhook processing on production.
- Preserve local development. Production D1 must be new and isolated, migrations must run against the approved binding, no test records or local secrets transferred.
- Document the actual open launch gates (support mailbox receipt, privacy and retention/deletion decisions, private-route analytics/logging, Google consent and fresh credentials, Paddle verification/default payment link, live billing implementation and actual provider tests).

Plan:
1. Integrate the two local-only commits from feature/pro-account-navigation. Preserve current pricing and refund links. Keep all generated output and unrelated files unstaged.
2. Add a strictly opt-in production auth origin validator and status-only navigation route consistent with the server gate. Keep auth/checkout disabled by default. Check callback and sign-in origins. Keep production browser navigation requests disabled unless separately enabled by a non-secret build flag, preserving default static behavior. Limit sandbox billing configuration to local auth; no live key or live checkout code gets enabled in this change.
3. Add regression tests for config separation, origin mismatch, public-only release and existing account/billing behavior. Run typecheck, tests, dev route smoke and production preview; check for secret exposure and document visual limits.
4. Write deployment runbook (D1 binding/migration, Google redirect URI, Worker secrets, launch gates and rollback). Never bind a placeholder database, deploy local env, move test data or enable real payments. No production merge or deployment while the candidate is unverified. Separate legal and provider decisions require owner review.
5. Owner confirmed on 2026-12-28 00:14 PKT that a test to support@zaibitools.com arrived in Gmail; public MX records are present. Add only the domain contact to footer, About, refund and privacy pages, no private forwarding address or response-time promise. Verify the raw HTML links and current unpaid status.

What changed:
- Integrated account navigation and current sandbox hosted URL support from c79fa65/de67242, without regressing Pricing/Refund links. Scoped Tailwind source scanning to app/components/lib, retained status-only no-store navigation and disableRefresh.
- Auth origin is now exact localhost or explicitly opted-in https://zaibitools.com with the full DB and secret configuration. Production client navigation remains off in default builds. API checks the configured URL origin and same-origin POST; sandbox checkout, portal and webhook remain local-only and fail closed with copied test settings on production. No live billing code, provider resources or runtime switches activated.
- Added the verified public support address to shared footer, About, refund and privacy questions. No personal forwarding mailbox, refund guarantee or response-time promise. No D1, domain, build settings or Paddle account changes.
- Added docs/production-launch.md, updated README, CLAUDE, IMPROVE.

Checks so far:
- Full Vitest suite PASS: 148 tests in 24 files, including production opt-in, exact origin, cookie config, copied-sandbox-secret denial, and status-only account navigation. Final npm run typecheck PASS.
- Default npm run dev: 38/38 expected HTTP responses; 26 public HTML pages all contain support mailto, no account/sign-in CTA; 28 public routes/health/sitemap 200; 3 account/workspaces 307; access 401; navigation and five auth/billing POSTs 503. Pricing still unavailable with both intended prices.
- Before the final contact-only and public navigation-flag changes, local D1 dev generated Google Accounts redirect (HTTP 200, not followed), signed-out navigation 401, sign-in page 200, rejected foreign POST origin 403. Provider redirect/session and payment completion were not repeated. No production provider tests.
- npm run preview (invokes production npm run build): PASS. OpenNext build completed; 26 static pages and sitemap packaged. Worker preview: all 38 expected responses PASS including contact link in all 26 public pages, no sign-in/account CTA, 28 public routes 200, private redirects/access and auth/billing endpoints fail closed. Dry-run upload 10098.03 KiB / gzip 2173.83 KiB, ASSETS only. 99 package and asset files scanned: zero configured value or credential pattern matches, zero Gmail addresses in public HTML, all 26 static pages have support mailto, generated environment exports empty. No production changes during tests. The first packaging process was interrupted by connection loss after Next compilation; restarted and completed successfully.
- Real mobile/browser UI, private-route analytics/logging and provider/legal gates: NOT RUN / not yet approved. Do not enable customer accounts or live payment functionality from this candidate.

---

## 2026-12-27 - Paddle domain review preparation

Status: DEPLOYED and verified (public pricing/refund only; support contact, Paddle verification and real accounts/payments pending)
Branch: feature/paddle-approval-pages from public main.

Goal:
- Publish-ready information for Paddle domain review: planned Pro pricing, actual feature limits and accessible refund information. Owner approved $7.99/month and $59/year and explicitly wants payment disabled until approval.

Plan:
- Add static /pricing with Free (15 existing tools), the two planned Pro subscription prices from the existing billing defaults, feature and batch-limit descriptions, and a clear pre-launch notice. Link to the existing guides and free tools, not checkout or account routes.
- Add static /refund-policy using the existing LegalPage pattern. No purchases or charges today; for future Paddle purchases, explain its published refund policy and cancellation/support process without inventing guarantees or limiting statutory rights. Link official Paddle policy and support. Link both pages from footer; pricing from the home page; both from Terms; add canonical metadata and sitemap entries.
- Keep Terms and Privacy accurate about current public-only mode. Do not expose authentication, D1, sandbox or live payments; no offer schema, payment buttons, provider scripts, keys or new dependencies. Release requires owner review of wording and separate merge/deployment approval.
- Verify planned prices and scope against README and existing code, official Paddle domain-review and refund guidance; run typecheck/tests, default dev route smoke, production build and Worker preview; record actual visual and manual limitations.
- Risks: avoid misrepresenting availability, legal guarantees, incomplete paid workflows, publication or review approval. Site must accurately state it is pre-launch; approval is Paddle's decision.

Sources:
- https://www.paddle.com/help/start/account-verification/what-is-domain-verification
- https://www.paddle.com/legal/refund-policy
- https://developer.paddle.com/build/go-live-checklist/

Changes and checks:
- Plan recorded before implementation; separate branch from public main.
- Added two static pages, canonical metadata and sitemap, footer links, pricing entry on homepage, Terms cross-links, README and CLAUDE launch boundaries. Prices come from default billing values without environment configuration. No change to any payment/auth endpoint, provider config, data storage or existing tool engine.
- Initial typecheck hit stale generated route types from the previous feature branch; regenerated via next typegen and typecheck PASS. Vitest PASS (136 tests in 21 files). Default dev: all 26 public pages plus health and sitemap (28 requests) returned 200; /account 307. HTML verified both prices, planned notice, official refund/support URLs and no account/checkout links on pricing. Browser availability probe timed out; full visual/manual checks not run. Owner received local preview links. npm run preview invoked npm run build and PASS: both routes prerendered static; packaged 26 static pages plus sitemap. Worker preview returned 200 on pricing, refund, home, Terms, Privacy, About, compressor, both Pro guides, sitemap, health. Account redirected 307, Pro access 401, all five auth/billing POSTs 503. Verified rendered planned prices, unavailable notice, nav links, official policy, sitemap, new HTML files, empty environment exports and no credential-like Google/Paddle API values in generated package. Preview left running locally for owner review.
- Additional go-live checklist finding: a reachable public contact email or contact form is required. Existing About links are not sufficient evidence of customer support; owner asked to confirm a real support address before domain submission. Do not publish a personal email or invent an address. Paddle live account remains unverified, domain not submitted here.
- Owner explicitly approved publishing these two public-information pages. PR #53 merged to main at 876ce5d (feature dd0a67c). Public pricing and refund routes remained 404 after the merge and active Worker was still the old version. Workers Builds history read returned 403; automatic build outcome could not be confirmed.
- Owner explicitly granted a one-time manual fallback override on 2026-12-27 at 23:41 PKT. Verified branch tree exactly matched merged main, source state clean aside from generated files, default Wrangler config ASSETS only, and the tested package contained the two HTML pages and empty environment exports. Dry-run upload 10069.73 KiB / gzip 2166.74 KiB; scanned 99 package files against five configured private values with zero matches and zero Google/Paddle credential-pattern matches.
- Manual Wrangler deploy of previously tested package PASS: 30 assets uploaded, Worker version f00488b4-c1f0-485b-bedd-90dbe02ca823. Cloudflare API confirmed 100% active traffic on that version and ASSETS as the only binding. All 26 live public pages plus health and sitemap returned 200; account and both private workspaces returned 307; access 401; five auth/billing POSTs 503. Live homepage links, both prices and unavailable notice, no private checkout CTA, Paddle refund link and both sitemap entries verified. No live signup, webhook, D1 or payment enabled. Support email MX records not found during preflight; do not publish unverified support address. Domain verification remains pending.
- Documentation-only verification branch is separate from the tested release; no additional deployment initiated.

---


---

## 2026-12-27 — Public release with accounts and payments disabled

Status: TESTED locally. Owner approved factual disclosures and deployment of the public update only. Phase 7 skipped.
Branch: `feature/public-release` from Phase 6 at `7149766`. Release together against main to avoid intermediate deployments.

Plan:
- Keep all 15 free tools and both public guides. Mark Pro unavailable in navigation, metadata and guides. Update About, FAQ, Privacy and Terms to describe current availability. Provide free alternatives. No signup, checkout, billing or real provider use.
- Isolate local D1 in wrangler.jsonc, keep the existing production Worker asset binding and fail closed on private routes in the public release. Check auth, billing and access handlers and cover disabled paths with tests. No Phase 7 analytics changes.
- Verify typecheck, lint, tests, build, dev, Worker preview and bundle size. Exercise all public routes, private endpoints, redirects, static assets, mobile/desktop and anonymous downloads with synthetic files. Verify no credentials or generated changes staged. Merge only a tested release, monitor Workers Builds, use authorized fallback if necessary and verify live. Preserve both stashes and release bundle.
- Risks include accidental enabling of account flows, local D1 config reaching production, stale static documents, Worker size, and unintended changes to free features. Record actual results, including any failed checks.

Changes and checks:
- Isolated D1 in the local Wrangler environment and restricted authentication configuration to localhost. Added disabled auth and billing endpoint coverage. The default Worker has no DB binding. Both Pro guides are marked unavailable with free alternatives, no checkout links and WebPage metadata without a software offer. Updated About, Privacy, Terms, footer, FAQ, sitemap, README.md, CLAUDE.md and IMPROVE.md. Free engines unchanged.
- Before deployment, the existing Worker had only ASSETS. The available token could read Worker settings but D1 discovery returned 401. The public release requires no D1 provisioning. No real Google or Paddle operations, account configuration, paid subscriptions or customer data were requested for this release. The live root and health returned 200 and /bulk-image-processor returned 404.
- Ubuntu-22.04 offline lockfile dry run, npm run typecheck, npm run lint, npm run test -- --maxWorkers=2 (136 tests in 21 files), focused billing tests (12) and npm run build — PASS.
- npm run dev on 3179 — PASS. All 24 public pages returned 200. Both guides, FAQ/footer and approved disclosure updates checked. Sign-in displayed the unavailable notice. Account, sign-out and both workspaces redirected to sign-in. Access 401, six disabled auth and billing POSTs 503 with no-store, no cookies or redirects. Healthy API, sitemap and PDF worker 200 application/javascript, legacy redirects 301. No unexpected server errors.
- Automated Edge on dev — PASS. 27 routes at both 375 and 1280 px, dark OS preference, no horizontal overflow, no account or checkout links, two anonymous image results and no observed browser errors, uploads or ads. External scripts stubbed.
- First Worker preview — all free tools exported synthetic samples. Reopened JPG/PNG/WebP and 14 other exports using Sharp and pdf-lib. The initial file scan hit a directory with a file extension. Corrected scanning to read files only. Found local deployment credentials in the generated server environment module, absent from public assets. Stopped before upload. The current token differs from the historical tracked module. Owner approved removing only that module from the index and ignoring it. Historical revocation remains unverified.
- Updated scripts/static-pages.mjs to clear compiled environment values before preview and deployment. Repeated typecheck, lint, all 136 tests, build and npm run preview — PASS. Generated module contains three empty exports. No configured Cloudflare credential matches across 1,538 generated files or three dry-run outputs. No client secret markers. Compressed Worker 2,175.13 KiB.
- Final preview on 8819 — PASS. 24 public pages matched the packaged HTML and sitemap. All 32 static references loaded. PDF worker 200 text/javascript. Same private redirects and disabled POSTs as dev. Repeated both Edge widths and compressor downloads, AVIF, preset, compare, reset, oversized recovery and KB landing pages. No unexpected preview server errors.
- Full working-tree git diff --check failed only on generated handler.mjs whitespace. Excluded remaining generated changes and preserved both stashes and the release bundle.
- NOT RUN by scope: real Google, Paddle, D1 provisioning, live payments, physical devices, print and comprehensive manual checks. Deployment verification follows separately.

## 2026-12-27 - Local account and Pro navigation

Status: TESTED locally (no merge or deployment; full manual regression still pending)
Branch: `feature/pro-account-navigation` stacked on public-main checkout fix `de67242`.

Goal:
- Make account management and the correct Pro editor links discoverable after local sign-in, while preserving the public-only production release.

Plan:
- Use a local-only, status-only no-store navigation check based on existing server entitlement logic. Never send profile fields or use browser state as authorization. Non-local origins do not fetch account status; production stays unavailable.
- Share a client navigation state across the existing SiteShell, header, directory and footer. Show Sign in / My Account as appropriate; paid tool cards/menu/footer reach private editors only for verified Pro, free accounts reach account upgrade, public preview links stay unchanged.
- Add local context to the two guide notices/links; keep public static notices, metadata and existing free tools unchanged. Existing account page remains the profile/membership/billing/sign-out destination.
- Test localhost/production state mapping, link decisions and status-only response, existing authorization and public disabled behavior, typecheck/unit/build/local preview and browser where available. No keys, actual billing, new dependency, merge or deploy.

Risks:
- Avoid public dynamic rendering, personal data leakage, stale membership navigation, and use of UI state for access. Keep all server checks unchanged.

Changes and checks:
- Added local-origin-only navigation provider and status-only dynamic API route, server configured-auth guard, conditional account entry, correct private workspace links in tool directory/header/footer, and local guide actions. No profile information or token returned. Existing workspace and per-batch authorization unchanged. Updated README.
- Typecheck PASS; Vitest PASS: 141 tests across 22 files including local/foreign origins, Free/Pro/anonymous mappings, no-store status-only route and default disabled behavior.
- Restarted Next dev with local environment after HMR did not recognize new endpoint. Local anonymous navigation returned 401. Owner confirmed My Account is visible but reported fast flickering; dev logs showed repeated successful navigation requests interleaved with recompiles. Follow-up plan: limit Tailwind source detection to app/components/lib to avoid runtime database/output files, make the navigation-only session check non-refreshing, and only refresh on persisted pageshow (back/forward cache). Verify typecheck, unit tests, local status and owner visual stability before release checks.
- Flicker follow-up: restricted Tailwind detection to actual app/components/lib source, requested non-refreshing session lookup for the navigation endpoint, and limited pageshow rechecks to restored pages. Typecheck and all 141 tests/22 files passed again. Restarted local dev; homepage returned 200. Owner confirmed the blinking stopped. In the restarted dev log, successful authenticated status checks appeared without the previous recompilation loop. All 24 required public/health routes returned 200 and anonymous navigation returned 401. Stopped dev for build verification.
- npm run build PASS; all public tools and guides remain static; private account and navigation endpoints remain dynamic. npm run preview PASS: OpenNext bundle built and local Wrangler started. Homepage, compressor, both guides, About, Privacy, Terms and health returned 200; account and both private workspaces returned 307; Pro access 401; account navigation 503 with private, no-store. Public homepage has no account CTA and retains unavailable Pro preview; PDF guide retains public notice and has no workspace CTA. Stopped preview. No live resource changed. Full mobile and all-tool manual functionality checks remain NOT RUN.

---
## 2026-12-27 - Accept Paddle sandbox hosted checkout root path

Status: TESTED locally (production build/preview not run, no merge or deploy)
Branch: `fix/paddle-hosted-checkout-url`

Goal:
- Accept the sandbox hosted checkout link returned by Paddle without requiring the older /checkout/ path.

Plan:
- Extend the existing sandbox URL validator narrowly; retain sandbox host, HTTPS, hosted checkout ID, and no query/fragment restrictions.
- Add regression tests for both supported URL forms and rejection of other hosts, live keys, and query/fragment variations.
- Update README, run typecheck, tests, dev route and production build/preview checks as applicable; document any skipped checks.
- Test the real sandbox webhook through a temporary route-only relay after approval. Do not expose the development server or change production configuration. No merge or deploy.

Risks:
- Avoid widening host or query acceptance and never record private credentials or callback/transaction URLs. Preserve existing unrelated work.

Changes and checks:
- Accepted Paddle's actual sandbox root hosted checkout path as well as the existing /checkout/ path. Added regression coverage and updated README; sandbox-only host, HTTPS, ID, and no query/fragment checks remain.
- `npm run typecheck` PASS; `npm run test` PASS (137 tests, 21 files).
- Local dev restarted with the documented local D1 environment; unsigned webhook returned 401. A temporary route-only, time-limited relay rejected unrelated paths and unsigned POSTs. A signed synthetic event returned 200 through the tunnel.
- Owner confirmed real local Google sign-in and a real monthly Paddle sandbox checkout. The exact temporary destination recorded transaction.completed, subscription.created and subscription.activated delivered on their first attempt. Aggregate D1 checks confirmed one recent checkout, one completed payment, two active subscription events and one valid Pro entitlement. No real money, live settings, or production resources were changed.
- Owner confirmed the sandbox billing portal opens. Initially reported both Pro workspaces opened, then reported that tools still show unavailable; this is unverified at the exact private workspace paths. Public guides deliberately remain unavailable and the header has no account link. Navigation/profile feedback is a separate follow-up. Functional editor export remains NOT RUN for the real user.
- Owner elected to finish the payment tests; annual checkout and real cancellation lifecycle NOT RUN. Production build/preview for this fix and full physical-device/manual regression NOT RUN; keep the branch out of production until reviewed.
- Temporary Paddle sandbox destination was verified inactive and tunnel/relay processes stopped; sandbox membership was preserved. The local dev server was later restarted for the owner's separate Pro navigation report only. No live payment or account setting changes.
- Original release verification worklog preserved in a named stash; no generated files staged.

---

## 2026-12-27 — Phase 6 account and billing privacy review

Status: TESTED locally. Internal review complete. Disclosure and provider decisions remain open. Public copy unchanged.
Branch: `feature/pro-phase-6` from `fix/preserve-pro-revocations` at `7a433ee` (draft PR #50).

Goal:
- Resolve the evidence gap behind the open account disclosure item in IMPROVE.md. The privacy page says names are not collected. Optional accounts store profile data, and lib/billing/paddle.ts sends an email when creating a sandbox customer. Prepare an owner review of what the app stores and shares. Preserve anonymous free tools and on-device file processing.

Plan after approval:
1. Trace account, session, billing and entitlement fields through migrations/0001–0004, lib/auth/server.ts, lib/billing, app/api/auth, app/api/billing and app/api/pro/access. Record each source, purpose, destination, storage location, expiry and deletion behavior. Distinguish observed behavior from configuration-dependent or unknown behavior.
2. Inspect app/layout.tsx, account and workspace pages, callback redirects, cache headers and logs. Use synthetic local D1 accounts and stubbed network requests to check whether profile fields, session data, billing identifiers, filenames or document contents reach public HTML, analytics requests, URLs or logs. Record only redacted findings. Document what stubs cannot verify.
3. Compare findings with app/privacy/page.tsx, app/terms/page.tsx, lib/data/initialData.ts and account copy. Prepare an internal docs/account-data-review.md with file references, discrepancies, draft wording and questions on retention, deletion, analytics, billing disclosures and support. Keep public copy unchanged until separately approved.
4. Add focused regression tests under lib/auth or lib/billing for confirmed gaps where feasible. Document reproducible issues and proposed fixes in IMPROVE.md and results in WORKLOG.md. Update README.md and CLAUDE.md only if verification instructions change. Seek approval before runtime changes, new services, legal text or product policy decisions.

Risks and checks:
- Avoid confusing local processing of tool files with storage of account data. A synthetic test cannot establish provider retention or real OAuth and checkout behavior. Keep real Google OAuth and Paddle testing deferred. No live payments, secrets, production data, configuration changes, merge or deployment.
- Verify documentation against source, run git diff --check on intended files and compare the branch with PR #50. For tests or code changes run npm run typecheck, npm run lint, npm run test and npm run build in Ubuntu-22.04. Run local dev and Worker preview for route checks with synthetic fixtures. Verify anonymous access, private no-store responses, both Pro gates, revoked access after replay, public assets, 375/1280 px layouts and network and log checks. Explicitly list unverified items.

What changed:
- Added [the internal review](docs/account-data-review.md), including the D1 inventory, lifecycle, recipients, local evidence, unverified provider behavior, owner decisions and draft language. Recorded follow-ups in IMPROVE.md. No changes to public wording, routes, runtime behavior, dependencies, provider settings or deployment. git diff --exit-code against the billing fix for app, components, lib/data and public returned 0.
- Extended lib/billing/billing.test.ts to check the exact mocked checkout and portal paths and JSON bodies plus the normalized fields retained from a synthetic event with unrelated personal data. No real provider traffic. Existing verification commands remain unchanged.

Findings:
- Account profile and billing records need disclosure separately from on-device file processing. Privacy omits optional name collection, sessions and billing email sharing. About counts Pro tools in its no-account claim. Terms omits subscriptions. Retention, deletion, provider token handling, support, callback logging and analytics scope need owner decisions. See the internal review for source references and limits.

Checks:
- Ubuntu-22.04 offline lockfile dry run, npm run typecheck, npm run lint, npm run test -- lib/billing/billing.test.ts (12 passed), npm run test -- --maxWorkers=2 (135 passed in 20 files), npm run build — PASS.
- npm run dev (3179) — 24 public pages returned 200 both anonymously and with a synthetic account. No tested session, profile or billing markers and no Set-Cookie on authenticated public HTML. Healthy API, sitemap 200, PDF worker 200 application/javascript, both legacy redirects 301, private workspace/account redirects 307, empty access 401 and unsupported auth GETs 404.
- Synthetic D1 on dev — first concurrent harness encountered SQLITE_BUSY during sign-out/cleanup. Reran separately after the other fixtures exited. Confirmed no previous matching account remained. Signed billing lifecycle, denial after replay and renewal, origin rejection, logout, session replay and dependent row cleanup passed. The callback error simulation returned 302 to a generic sign-in error with no-store. Its incoming synthetic state marker appeared in the development log. No tested identity, session or secret marker matched the scanned log.
- Automated Edge on dev — 27 routes at 375 and 1280 px, logged-in account at both widths, both editors also at 320 px. Synthetic image and PDF batches, cancellation and downloads completed. Both analytics script hosts requested. Stubbed external responses. No observed upload, external cookie, private-path referrer, selected markers in URLs/bodies/referrers or console, ads or browser errors. This cannot establish actual analytics payloads.

- npm run preview (8819) — PASS. Repeated signed and anonymous route checks, D1 lifecycle, logout and dependent-row cleanup, privacy probes and automated Edge checks above. Both workspaces denied revoked access after duplicate payment and renewal. No selected request or console markers or uploads observed. A generic 302 callback error returned no-store. The state marker was absent in local Worker logs (two dev matches, zero preview). Matched all 24 packaged pages to sitemap, fetched 32 static references, verified PDF worker 200 text/javascript and repeated guide/header checks three times.
- Scans found none of the checked secret identifiers or synthetic markers in public JS/HTML. No tested secret, profile or document markers or server error patterns in dev, build and preview scans apart from the separately checked dev callback marker. Stopped servers and removed temporary synthetic configuration. All 27 local links checked in the review resolved.
- Full git diff --check — FAIL only on generated .open-next/server-functions/default/handler.mjs whitespace. Excluded generated files and the existing bundle.

Not tested:
- Real Google OAuth, Paddle sandbox and live payments — NOT RUN by owner request. Production logs, provider retention, actual analytics scripts, physical devices, print and full manual checklist — NOT RUN. Local simulated errors cannot verify successful provider callbacks or production logging. No merge or deployment.

Commit/PR:
- Staged whitespace check passed. Review 99387ac, [draft PR #51](https://github.com/asad-bukhari/photoshop-opt-website/pull/51) targets the billing fix. GitHub CLI returned the PR URL despite a WSL systemd user session startup warning.

## 2026-12-27 — Preserve explicit Pro revocations during billing updates

Status: TESTED locally. Phase 5 revocation blocker resolved on this branch. No merge or deployment.
Branch: `fix/preserve-pro-revocations` from Phase 5 `feature/pro-phase-5` at `10c878b` (PR #49).

Goal:
- Keep an explicit revocation in effect for the same user, subscription and Pro plan until deliberately cleared by an authorized action. Preserve ordinary billing recovery for unrevoked subscriptions and independence of other subscriptions.

Cause and scope:
- Phase 5 observed 403 becoming 200 after duplicate payment delivery. In lib/billing/events.ts the event insert ignores a duplicate ID, but the remaining D1 batch still deletes the entitlement and inserts a fresh row without revokedAt. Filtering duplicates alone would leave the same issue on renewals and stale events with distinct IDs.
- Use the existing entitlement key and revokedAt column in migrations/0002_access.sql. Keep lib/auth/access.ts, the billing state view, provider validation and account UI unchanged. No new migration, dependency, reinstatement endpoint or production data changes.

Implementation after approval:
1. In lib/billing/billing.test.ts convert the Phase 5 it.fails case to an ordinary test. Verify it fails on the baseline for the observed access change. Assert the original timestamp survives and duplicate delivery does not increase event count.
2. In lib/billing/events.ts keep reconciliation in one DB.batch. Restrict entitlement cleanup to unrevoked rows for the matching subscription and customer. On a valid active paid period, use a conflict handler on (userId, subscriptionId, plan) that updates only startsAt and expiresAt. Never reset revokedAt. Keep revoked rows through inactive periods so cancellation, failed payment and later recovery cannot erase the decision.
3. Test stale and distinct events, renewal, payment failure and retry, cancellation and reactivation, expiry, cross-account isolation and ordinary unrevoked recovery. Simulate explicit reinstatement only in test fixtures. Verify access still requires an active paid period and correct ownership after clearing the flag.
4. Repeat the Phase 5 signed synthetic delivery against local D1 on dev and Worker preview. Verify the original timestamp, 403 from /api/pro/access and denied editor access in both Pro workspaces after replay and renewal. Check a valid control account and anonymous free tools. Keep real Google OAuth and Paddle testing deferred.
5. Update WORKLOG.md, IMPROVE.md and CLAUDE.md with results and the billing invariant. Close the blocker only after reproduction and regression checks pass. Target Phase 5 for the draft fix PR. No merge, deployment or live payments.

Risks and checks:
- Already erased timestamps cannot be inferred from provider events. Do not invent or backfill revocations. Verify inactive rows cannot grant access and refreshed period dates do not override revocation.
- Run npm run typecheck, npm run lint, focused billing and full Vitest suites, npm run build, npm run dev and npm run preview in Ubuntu-22.04. Check public routes, redirects, health, worker assets, private cache headers, 375/1280 px layouts, logs and network using synthetic data only. Record failures and skipped checks. Exclude generated artifacts and the existing bundle. Check staged and branch diffs.

What changed:
- Changed lib/billing/events.ts to remove only unrevoked entitlements during reconciliation. A valid paid period now updates only startsAt and expiresAt on a conflicting user/subscription/plan key. Existing D1 batch, subscription ownership checks, payment logic and access query are unchanged. No migration or new reinstatement path.
- Converted the expected failure to an ordinary regression and added lifecycle and two-account cases in lib/billing/billing.test.ts. Recorded the invariant in CLAUDE.md. Previously erased timestamps cannot be reconstructed by this change.

Checks:
- Before the fix, npm run test -- lib/billing/billing.test.ts reproduced the issue (8 passed, 1 failed). The replay assertion expected false and received true. Baseline typecheck passed.
- After the fix, offline lockfile dry run, typecheck and all 11 focused billing tests passed. Tests cover duplicate event count, timestamp preservation, failed payment, retry, stale events, cancellation, reactivation, renewal, account isolation and paid-period boundaries after synthetic reinstatement.
- npm run lint, npm run test -- --maxWorkers=2 and npm run build — PASS in Ubuntu-22.04. 134 tests in 20 files with no expected failures. A syntax-only check of the temporary harness initially parsed imports as CommonJS. Checking as a module succeeded.
- npm run dev (3179) — PASS. All 24 public documents returned 200. Anonymous account and both workspaces redirected to sign-in, access 401 private no-store. Healthy API, sitemap 200, PDF worker 200 application/javascript, two legacy redirects 301 and unsupported auth GETs 404. No detected server errors or synthetic secret markers in dev logs.
- Local D1 dev — PASS. Signed synthetic webhook replay left two unique events and the original revokedAt. After replay, cancellation, stale delivery, reactivation and paid renewal the API returned 403 and both workspace pages showed Pro access required without file inputs. The new period end was stored. Explicit fixture-only clearing restored eligible access. Failure, recovery, expiry, renewal, cancellation, anonymous and foreign-origin rejection, altered signature rejection, sign-out and session replay passed. Final count 15 unique events.
- Automated Edge on dev — PASS. 27 routes each at 375 and 1280 px with OS dark preference, anonymous multi-file inputs, picker/drop, AVIF, preset, comparison, format downloads, recovery, reset and 20/50/100 KB pages. No observed uploads, ads, browser errors or Pro requests from free compression. External requests stubbed.

- npm run preview (8819) — PASS. Repeated the signed local D1 sequence including 15 unique events, exact timestamp preservation, 403 and denied editor checks after replay and renewal. Repeated HTTP and Edge checks successfully. All 24 public URLs matched sitemap and packaged HTML. All 32 referenced static assets returned 200. PDF worker returned text/javascript. Anonymous private responses were no-store. Repeated guide, sitemap and access header checks three times.
- No matches for checked synthetic markers or server error patterns in dev, build and preview log scans. No checked secret identifiers or fixture markers found in public JS. Removed disposable accounts and temporary test configuration. Stopped local servers. Marked the specific blocker resolved in IMPROVE.md.
- Full git diff --check — FAIL only on generated .open-next/server-functions/default/handler.mjs whitespace. Excluded generated files and the existing bundle. Both stashes preserved.

Not tested:
- Real Google OAuth and Paddle transactions — NOT RUN by owner request. Local synthetic sessions and signatures do not validate provider setup. Physical devices, print and full manual tool checklist — NOT RUN for this billing-only change. Production verification — NOT RUN. No merge or deploy.

Commit/PR:
- Staged whitespace check passed. Fix 26fc1a3, [draft PR #50](https://github.com/asad-bukhari/photoshop-opt-website/pull/50) targets Phase 5. GitHub CLI returned the PR URL despite a WSL systemd user session startup warning.

## 2026-12-27 — Phase 5 integration and release readiness checks

Status: TESTED locally. Release blocked by loss of explicit revocation during duplicate billing delivery.
Branch: `feature/pro-phase-5` from `feature/pro-bulk-image-processor` at `ec3e586` (PR #48).

Goal:
- Verify the combined authentication, sandbox billing and two Pro workflows without changing anonymous tools. Produce a list of reproducible issues and remaining release blockers. No merge, deployment, live payments, provider configuration, XLSX work or new dependencies.

Plan after approval:
1. Review package.json, scripts/static-pages.mjs, lib/data/tools.ts and app/sitemap.ts. List expected static pages, redirects, private routes and assets. Compare both dev and Worker preview against the list. Check health, PDF worker MIME, metadata, no private static content, public pages without session cookies and private no-store responses.
2. Use isolated local D1 migrations and synthetic users. Exercise lib/auth/server.ts, app/api/pro/access/route.ts and both account workspaces with anonymous, Free, active, expired and revoked access. Verify sign-out and loss of entitlement between loading and starting a batch. Test local billing handlers with signed synthetic events for duplicate delivery, out-of-order updates, renewal, failure, cancellation and expiry. Confirm a checkout redirect alone grants nothing.
3. Exercise both Pro components using synthetic CSV, PDF and image files. Check mappings, missing values, duplicate names, previews, individual and combined PDFs, image dimensions, alpha, size limits, marks, corrupt inputs, cancellation and ZIP contents. Reopen downloads independently. Verify files and settings stay local.
4. Check all free tools signed out, including multi-image compression and the 20/50/100 KB pages. Inspect 375 and 1280 px layouts, light mode, network requests, console, logs and client bundles for regressions, uploads, ads and leaked test markers. Distinguish automated coverage from physical-device and manual checks.
5. Add focused tests alongside affected modules for coverage gaps. Record reproduction steps, severity, expected and observed results in WORKLOG.md and track outstanding issues in IMPROVE.md. Update README.md and CLAUDE.md if verification instructions change. Seek approval for product changes or broader fixes.

Checks and risks:
- Run npm run typecheck, npm run lint, npm run test, npm run build, npm run dev and npm run preview using existing Ubuntu-22.04 dependencies. Record exact results, failures and skipped checks. Keep temporary fixtures outside shipped code. Preserve generated output, the release bundle and stashes. Check staged and branch diffs against Phase 4.
- Synthetic tests cannot establish real Google OAuth or Paddle sandbox behavior. Both remain deferred. Report missing configuration by name only. Desktop emulation cannot establish physical device memory limits.

What changed:
- Added lib/auth/accessRoute.test.ts. Mocked successive decisions on the same endpoint and asserted empty private no-store responses for 401, 200, 403 and 503. No runtime changes, new packages, external provider calls or production configuration.

Results:
- Used Ubuntu-22.04 with existing Linux dependencies. Corrected a duplicate shell separator before setup. Offline npm ci dry run passed. Applied all four migrations to fresh isolated local D1 storage with Wrangler. App exercises used disposable synthetic records in the development binding. No production D1 operations.
- npm run typecheck, npm run lint, npm run test -- --maxWorkers=2 and npm run build — PASS. 131 tests in 20 files. Includes paid renewal, scheduled cancellation, entitlement expiry, failed payment and out-of-order handling.
- npm run dev (3179) — PASS for 24 public pages, account and both private workspace redirects, 401 private no-store access, sign-in/out, health, sitemap, PDF worker (200 application/javascript), two legacy 301 redirects and 404 on unsupported auth GETs. No detected server errors or synthetic secret markers in the dev log.
- Dev billing integration — PASS for the original sequence. First harness launch forced ESM on a Wrangler worker using require. Reran with Node automatic module detection. Synthetic account saw both prices. All three billing actions rejected anonymous and foreign-origin requests. Altered webhook rejected (401). Seven unique events after duplicate delivery. Payment without active subscription stayed Free, paired state granted Pro, failure denied access despite stale payment, recovery restored access and cancellation survived stale activation. Forged checkout parameters did not grant Pro. Sign-out rejected a foreign origin, succeeded locally and invalidated the replayed session cookie.
- Automated Edge on dev with external requests stubbed — 27 routes at each of 375 and 1280 px, dark OS preference and no observed horizontal overflow. Both workspaces also fit 320 px. No observed uploads, ads or browser errors. Free, expired and revoked fixtures denied editor access and active Pro opened each editor. Both stopped generation on a simulated denied recheck.
- Signed-out dev exports — PASS for all 15 free tools. Compressor demo, picker, drop, add, multiple files, AVIF input, compare, preset, JPG/PNG/WebP outputs, missed-target recovery, reset and two downloads on each 20/50/100 KB page with no Pro requests. Reopened the other 14 sample exports with Sharp or pdf-lib, including passport and CNIC PNGs, merged 6-page PDF, 2-page extraction, single-page scan, JPG-to-PDF and rendered JPG.
- Pro dev downloads — PASS. Checked corrupt PDF, duplicate headers, field and manual mapping, preview, duplicate output names, cancellation and retry. Reopened two 2-page PDFs, a 4-page combined file and 100 single-page ZIP entries. Individual output matched ZIP bytes. Image checks included invalid input isolation, preset validation, rotation, duplicate names, text pixels, logo, transparency, 13,927-byte JPG under 20 KB, over-target recovery and partial ZIP (5 of 18 completed). Reopened outputs with Sharp and fflate.

Worker preview:
- npm run preview (8819) — OpenNext built and started locally. Sitemap URLs, public routes and packaged HTML matched exactly (24). All returned 200 without Set-Cookie and all 32 distinct referenced Next static assets returned 200. PDF worker 200 text/javascript. Both legacy redirects 301. Health healthy. Account and workspace redirects private no-store. Access 401 private no-store. Guide canonical, paid schema, private route exclusion and response headers passed three times.
- Local signed billing checks repeated with expiry and renewal. An expired period denied access and a new paid period restored it. Ten unique events after replay. Failure, recovery, cancellation, stale delivery, origin checks, sign-out and session replay behaved as expected. The script logged the revocation mismatch separately, so its successful exit does not mean every check passed.

Release blocker (P1):
- Reproduced in local Worker preview with a disposable D1 account. Link a synthetic checkout, deliver signed active and completed events and verify /api/pro/access returns 200. Set revokedAt on that entitlement and confirm 403. Redeliver the identical valid completed event within the signature window. Expected 403 with the revocation retained. Observed 200 and a cleared revocation. The event count did not increase.
- lib/billing/events.ts deduplicates the insert but still deletes and recreates the entitlement without revokedAt. Added a focused expected failure in lib/billing/billing.test.ts and tracked the fix in IMPROVE.md. Remove the .fails marker with the fix. Recheck duplicate and stale deliveries, renewal, expiry, recovery and both editors. No change to billing logic under this testing scope.

Final checks:
- Repeated the Edge workflows on Worker preview, including 27 routes at 375 and 1280 px, both workspaces down to 320 px, all free sample downloads and both Pro batches. Reopened all outputs checked on dev, including the 100 PDFs and partial ZIP (2 of 18 completed before cancellation). No observed uploads, ads or browser errors. No matches for checked fixture markers in dev/build/preview logs or public JS, checked secret identifiers in public JS, or preview server errors. Stopped local servers and removed temporary test configuration.
- After adding the test-only billing reproduction, repeated typecheck and lint successfully. Vitest reported 131 passed and 1 expected failure in 20 files. Focused billing suite confirmed 8 passed and 1 expected failure. This is a known defect despite exit code 0. Updated README.md and CLAUDE.md to describe actual coverage.
- Full git diff --check — FAIL only in generated .open-next/server-functions/default/handler.mjs. Excluded generated output and the pre-existing release bundle.

Not tested and remaining gates:
- Real Google OAuth, hosted Paddle sandbox checkout, portal and provider deliveries — NOT RUN per owner deferral. Synthetic sessions and local signatures cannot validate those integrations. Review account data disclosures, retention and billing terms before enabling providers. See IMPROVE.md.
- Full human checklist, physical Android/iOS, print, external CDN-dependent CNIC PDF and every free-tool option — NOT RUN. Automated Edge checks used local files and stubbed external requests. Production, merge, deployment and live payments — NOT RUN by request.

Commit/PR:
- Staged whitespace check passed. Tests and report b34cb25, [draft PR #49](https://github.com/asad-bukhari/photoshop-opt-website/pull/49) targets Phase 4. GitHub CLI returned the PR URL despite a WSL systemd user session startup warning.

## 2026-12-27 — Phase 4 Bulk Image Processor Pro

Status: TESTED locally. No merge or deployment.
Branch: `feature/pro-bulk-image-processor` from Phase 3 `feature/pro-bulk-pdf-generator` at `2a4fc55`. Target Phase 3 for the draft PR.

Goal:
- Apply reusable resize, watermark, compression and conversion settings to multiple images on device. Provide accurate per-file results, custom names, individual downloads and a ZIP. No uploads or new dependencies.

Free features to preserve:
- Leave components/ImageOptTool.tsx, its defaults, lib/utils/imageOptimizer.ts and the existing free routes ungated. Multi-file selection, drag/drop, adding files, demo, automatic processing, presets, target KB, JPG/PNG/WebP, browser-supported AVIF input, comparison slider, oversized recovery, individual downloads and reset stay anonymous. No new file-count limits or access checks on free tools. Keep the 20/50/100 KB pages and AVIF fallback.

Implementation after approval:
1. Add a clearly labeled Pro registry entry in lib/data/tools.ts, static guide in app/bulk-image-processor/page.tsx, metadata, JSON-LD, sitemap date and account link. Audit shared copy and free-schema assumptions. Link to the existing free compressor for basic multi-image compression. Keep the public layout session-free.
2. Follow the Phase 3 pattern for a dynamic, noindex /account/bulk-image-processor. Require getProAccess() on entry and recheck via GET /api/pro/access before every batch. Deny anonymous, Free, expired, revoked and unavailable states. Send no names, images or settings in access requests. Keep the private route out of static assets and sitemap.
3. Add components/BulkImageProcessorTool.tsx, typed settings and results in lib/types.ts and focused helpers in lib/utils/bulkImage*.ts. Reuse ToolWorkspace, FileDropzone, PrimaryAction, loadImage, photoResizer crop math, imageConvert format helpers, canvasEncode, object URL cleanup, downloadBlob and dynamically loaded fflate. Keep new code separate from the free processing path.
4. Support JPG, PNG, WebP and browser-decodable AVIF inputs. Preview selected files. Offer original size, proportional fit within bounds, or centered crop to exact dimensions. Apply optional text or local logo watermark with position, scale and opacity at final size before encoding. Preserve alpha for PNG/WebP and use a white background for JPG. Offer quality or strict decimal KB targets for JPG/WebP. Explain PNG limits and never silently change requested dimensions to meet a target.
5. Let users reuse settings across batches and explicitly save or load a versioned settings-only preset file. Validate imported options. Exclude file contents, logo, watermark text, paths and account data. Require reselecting private inputs. No automatic persistence. Support {name}, {index}, {width} and {height} filename tokens, output-derived extensions and deterministic duplicate suffixes after sanitization.
6. Process sequentially with progress and mobile-accessible cancellation. Isolate invalid files, verify Blob size and MIME and decode finished dimensions. Show original and final sizes, dimensions, status and reason per file. Flag oversized results, allow explicit individual recovery and exclude failed or oversized outputs from the standard ZIP with a visible count. Keep completed results on cancellation, label incomplete batches and invalidate stale outputs on settings or file changes. Release URLs and Canvas buffers on removal, replacement, reset and unmount.

Risks and checks:
- Bound decoded pixels, batch size and accumulated output after synthetic memory tests. Check unsupported encoders, alpha loss, large images, orientation, corrupt files, watermark clipping, duplicate names, failed targets and cancellation during encoding. No inherited limits on free compression.
- Vitest for geometry, names, preset validation, strict byte boundaries, result classification and cancellation. Run npm run typecheck, npm run test, npm run build, npm run dev and npm run preview in Ubuntu-22.04. Verify all 23 existing public documents, new guide, account, workspace, access states, health, sitemap, PDF worker MIME, redirects, static assets, headers and no private caching.
- Use synthetic local D1 sessions and generated images only. Check 320, 375 and 1280 px, light mode, 44 px controls, preview, per-file errors, cancellation, retry, reset and ZIP. Reopen downloads to compare bytes, pixels, dimensions, transparency, names and ZIP contents. Exercise the full anonymous compressor workflow and KB pages with multiple files and no session or Pro API request. Inspect network, console, logs and public bundles for uploads, ads, errors and secret or fixture markers.
- Update WORKLOG.md, README.md, CLAUDE.md and IMPROVE.md. Check staged and branch diffs, preserve stashes and bundle, exclude generated .open-next/.wrangler output. No merge, deployment or live billing.

What changed:
- Added the public guide, registry and account links, server-gated workspace, browser processor and focused tests. Reused fflate on ZIP request. No package changes. Compared the free compressor, engine and three KB pages against Phase 3 with git diff --exit-code (exit 0).
- Added original, fit and center crop modes, text/logo marks, versioned local settings, safe names and per-file output verification. Limited Pro batches to 50 files, 20 MB and 32 MP per source, 5 MB and 4 MP per logo, 6,000 px per side and 16 MP per output, 50 MB retained output. Failed and oversized results stay out of ZIPs. Cancellation keeps completed results.
- Updated README.md, CLAUDE.md and IMPROVE.md with usage, architecture and device testing follow-up.

Tests run:
- Ubuntu-22.04 with existing dependencies. Offline npm ci dry run, npm run typecheck and npm run test -- --maxWorkers=2 — PASS (130 tests in 19 files, including 8 new tests).
- npm run dev (3179) — PASS. All 24 public pages returned 200. Both workspaces and account redirected anonymous requests to sign-in. Access returned private no-store 401. Health healthy, PDF worker 200 application/javascript, both legacy redirects 301. No server errors in the dev log.
- Automated Edge on dev — PASS. Checked 375 and 1280 px with OS dark preference and the image workspace down to 320 px. Synthetic local D1 Free, expired and revoked cases denied access, active Pro opened the tool and a simulated denied recheck blocked processing. First test harness mixed paths and buffers. Corrected fixture input and reran successfully.
- Signed out, exercised demo, picker, drop, adding files, multiple images including AVIF, comparison, passport preset, JPG/WebP/PNG downloads, recovery from a missed 1 KB target, reset and two downloads each on the 20/50/100 KB pages. No Pro requests from free compression.
- Pro tests used synthetic images, including corrupt data and EXIF rotation. Tested preset round-trip and rejection, watermark text exclusion, text/logo placement, duplicate names, cancel, reset and downloads. Independent Sharp and fflate checks verified four PNGs and individual download bytes, 320 x 200 fit with transparency and text, 120 x 60 oriented image, 320 square WebP with transparent edge and red logo, white-backed 640 x 400 JPEG under 20,000 bytes, over-target noise excluded and a partial ZIP with 9 of 18 files on dev.

- npm run build and npm run preview (8819) — PASS. OpenNext published 24 local static documents and sitemap. Only the public image guide was emitted for this tool. All 24 returned 200. Health healthy, PDF worker 200 text/javascript, both legacy redirects 301. Three repeated metadata checks confirmed canonical, paid schema, public sitemap inclusion, private route exclusion, no public cookies, anonymous workspace 307 and access 401 with no-store.
- Preview Edge — PASS. Repeated the free and Pro workflows, 27 pages at each of 375 and 1280 px and Pro at 320 px. Verified downloads again including 13,927-byte JPG under 20 KB and partial ZIP with 4 of 18 results. Rejected 51 inputs. Of 23 noisy PNGs, 18 fit and 5 were excluded by the 50 MB cap. No detected uploads, ads or browser errors. External requests stubbed. No matching test markers in logs or public JS, no checked secret identifiers in public JS or preview server errors. Cleaned synthetic accounts and temporary test configuration.
- Full git diff --check — FAIL on generated .open-next/server-functions/default/handler.mjs whitespace only. Exclude generated OpenNext and Wrangler output and the existing release bundle from commits.

Not tested:
- Manual end-to-end checklist, physical device memory, unrelated tool exports and print — NOT RUN. Browser coverage above was automated with synthetic images. Real Google OAuth and Paddle transactions — NOT RUN per owner deferral. Local fixtures exercised access without provider credentials. Production verification — NOT RUN by request.

Commit/PR:
- Staged git diff --cached --check passed. Implementation d63060a, [draft PR #48](https://github.com/asad-bukhari/photoshop-opt-website/pull/48) targets Phase 3.

## 2026-12-27 — Phase 3 Bulk PDF Generator

Status: TESTED locally. Owner approved CSV and fflate, with XLSX deferred.
Branch: `feature/pro-bulk-pdf-generator` from Phase 2 `feature/pro-paddle-billing` at `b2b5dc5`. Target Phase 2 for the draft PR.

Goal:
- Turn a CSV and one existing PDF template into a named PDF per record, a ZIP of individual PDFs and an optional combined PDF. Keep rows, filenames, templates, previews and outputs on the device. Preserve every anonymous workflow. Real Paddle and Google testing remain deferred.

Proposed scope and approvals:
- Start with UTF-8 CSV and standard PDF text fields. Support manual text placement for flat PDFs. Defer XLSX to a separately approved dependency decision. Approved dependency fflate loads on demand for ZIP export. No new external scripts or services.
- Use synthetic local sessions and D1 entitlement fixtures. No production credentials, billing changes, public bypass or test-only access route.

Implementation sequence:
1. Register the Pro tool in lib/data/tools.ts and lib/types.ts. Audit registry consumers, metadata and JSON-LD helpers for free-only pricing claims. Keep /bulk-pdf-generator a static Server Component with canonical metadata, accurate Pro labeling, limits, instructions and a native link to /account/bulk-pdf-generator. Keep the private workspace out of the sitemap, prerendered assets and search indexing. Add an account link and leave app/layout.tsx session-free.
2. On the dynamic workspace use lib/auth/server.ts getProAccess(). Redirect anonymous visitors to sign-in, show account options for Free or expired users and fail closed when storage is unavailable. Recheck before each generation request using a private, no-store access endpoint that accepts no document content. Only status 200 enables generation. Explain that the server gates access to the app and cannot control code already downloaded to a browser.
3. Build components/BulkPdfGeneratorTool.tsx using components/tool/ where applicable. Add typed helpers in lib/utils/ for CSV parsing, mapping, safe names and PDF generation. Handle BOM, CRLF, quoted commas, escaped quotes, embedded newlines and leading zeros. Treat data as text. Report missing or duplicate headers, uneven rows, empty required values and filename collisions after sanitization with row numbers. Block generation until errors are fixed.
4. Dynamically import existing pdf-lib for template inspection and output. Detect standard editable text fields, suggest exact header matches and allow overrides. For flat pages support page selection, click or tap placement, numeric position and font size controls. Account for page rotation, crop boxes and preview scaling. Reject corrupt, encrypted or unsupported templates clearly. Flag unsupported glyphs and text overflow before export. No OCR, signature preservation or automatic font substitution promises.
5. Reuse the local pdf.js worker and lib/utils/pdfToJpg.ts preview pattern. Render generated output for several selectable records and pages using the same mapping as export. Invalidate stale results on edits. Keep values out of URLs, server logs, analytics payloads and browser storage.
6. Generate sequentially from a clean template per row. Flatten populated fields before combining to avoid shared form values. Support filename patterns such as invoice-{ID}-{row}.pdf, individual downloads, ZIP and optional merged output in input order. Show progress, cancellation and row-level failures. Avoid silently incomplete exports. Set and document file, row, page and output limits based on synthetic memory checks. Release object URLs, PDF workers and buffers on replacement, cancellation, reset and unmount.

Risks and checks:
- Vitest for CSV syntax, row validation, path traversal and duplicate names, coordinates, access states and cancellation. Reopen synthetic output PDFs and ZIP entries to verify page counts, ordering, filenames and per-row isolation. Check glyph and layout limits visually.
- Run npm run typecheck after code edits, npm run test, npm run build, npm run dev and npm run preview sequentially in Ubuntu-22.04. Check all 22 existing public pages, new overview, workspace, account, access endpoint, auth, health, sitemap, redirects, headers and PDF worker MIME. Verify anonymous, Free, active, expired, revoked and unavailable D1 states. Confirm static packaging excludes private routes.
- At 375 and 1280 px check both mapping modes, preview, exports, reset, cancellation, invalid inputs, light-only appearance, no ads, no console errors and no data uploads using synthetic files only. Check 320 px fit and touch targets. Scan public bundles and logs for secret and synthetic data markers.
- Update README.md, CLAUDE.md, IMPROVE.md and WORKLOG.md with actual limits, results and gaps. Check staged and branch diffs. Keep generated .open-next/.wrangler output, existing stashes and zaibi-redesign-release.bundle out of the PR.

What changed:
- Added a static Pro guide, registry entry, sitemap and metadata, account link, protected workspace and status-only access endpoint. Updated free/Pro labeling and kept existing tools anonymous.
- Added CSV parsing, form mapping, manual placement, PDF preview, filename and layout checks, cancellation, individual downloads, ZIP via fflate 0.8.2 and optional combined output. No new storage or document processing on the server.
- README, CLAUDE and IMPROVE document limits, setup, access boundaries and follow-ups. No XLSX, Phase 4, production changes, merge or deployment.

Tests run:
- npm run dev on 3179 — PASS in Ubuntu-22.04. 23 public HTML documents returned 200, healthy API, sitemap 200, both legacy redirects 301, PDF worker application/javascript. Sign-in/out 200, anonymous account and workspace 307 to sign-in, anonymous access API 401 private no-store.
- Local synthetic Better Auth sessions and D1 — PASS. Access API 403 and no editor for Free, expired and revoked users. Active grant returned 200 with editor. Simulated 403 on generation prevented download. No public test route.
- Automated Edge on dev with dark OS preference and external requests stubbed — 26 routes at 375 and 1280 px, two-file free compression, no observed uploads, ads or browser errors. Pro workspace fit 320, 375 and 1280 px. Reviewed mobile and desktop screenshots. Tested bad headers, duplicate filenames, automatic form matching, switching records and pages, manual placement on a rotated second page, cancellation, reset and invalidation after edits.
- Synthetic exports — downloaded individual, ZIP and combined PDFs plus a 100-record flat-template ZIP. Reopened with fflate and pdf.js. Confirmed individual bytes matched the ZIP, four combined pages contained the correct text in CSV order with isolated names and IDs, and first, middle and last files in the 100-record ZIP contained their expected text.
- npm ci --dry-run --offline --ignore-scripts --no-audit --no-fund, npm run typecheck, npm run test -- --maxWorkers=2 (122/122 in 18 files), npm run build — PASS. Added 10 tests covering CSV, mapping, filenames, positioning, export, validation, cancellation and Pro metadata.
- npm run preview on 8819 — PASS after a mobile fix. Initial Edge run timed out clicking Cancel during smooth scrolling. Moved Cancel to the mobile action bar. Repeated dev and preview checks successfully, including cancel and restart at 375 px, downloads, invalid PDF and CSV, Free/expired/revoked/active access, blocked generation on denied recheck, all 26 browser routes at 375 and 1280 and editor fit at 320. Rejected 101 records and a synthetic batch over 30 MB without publishing partial files.
- OpenNext published 23 static documents including the guide. The workspace and access endpoint were dynamic. Three preview checks passed for canonical, Pro schema, sitemap inclusion and exclusions, SAMEORIGIN, redirect and private no-store responses. Health, public routes and redirects passed as on dev. PDF worker 200 text/javascript. No tested credential or fixture markers in public JavaScript or final dev, build and preview logs. Removed temporary local Worker vars and test users.
- Whole-tree git diff --check — FAIL only in generated .open-next/server-functions/default/handler.mjs. Kept generated output outside the PR. Preserved both stashes and the untracked release bundle.

Not tested:
- Full manual regression checklist for all free tools, physical devices and print — NOT RUN. Browser checks used desktop Edge with emulated widths and third-party requests stubbed. D1 outage handling was covered by guard unit tests, not an induced Worker storage outage. Real Google and Paddle transactions remain deferred by owner. No production verification.

Commit/PR:
- `630bf4f` Add Pro CSV-to-PDF batch generation with local previews, ZIP and combined exports. [Draft PR #47](https://github.com/asad-bukhari/photoshop-opt-website/pull/47) targets Phase 2. Staged git diff --check passed for the 20 intended files.

## 2026-12-26 — Phase 2 Paddle sandbox

Status: TESTED locally with synthetic sessions and signed events. Real Paddle sandbox and Google checks pending credentials.
Branch: `feature/pro-paddle-billing` from Phase 1 `82dd603`. Target the authentication branch for review.

Goal:
- Offer a single Pro plan in Paddle sandbox at USD 7.99 monthly or 59 annually. Preserve anonymous tools. No live billing, production changes, deployment or merge.

Plan:
- Add migrations/0003_billing.sql and lib/billing helpers for server-created customer and transaction links, deduplicated signed events, subscription state and paid access periods. Keep the Phase 1 guard authoritative.
- Add origin-checked account POST actions for hosted checkout and portal, and a raw-body verified webhook under app/api/billing. Restrict Paddle endpoints to sandbox. Add account controls, no shared scripts or new dependencies.
- Guard against replay, stale renewals, customer or price mismatches, overlapping checkout and access from redirects. Test paid activation, renewal, failed payments, scheduled and immediate cancellation and expiry with synthetic data.
- Run local migrations twice, typecheck, Vitest, build, dev and Worker preview, route and Edge checks at 375/1280, secret and diff checks. Document credential gaps, setup and risks in README, CLAUDE, IMPROVE and WORKLOG. Exclude prior generated files, stash and release bundle.

What changed:
- Added sandbox-only price validation, customer creation, pending checkout reuse, checkout locking (migration 0004), portal sessions and account controls. No new packages or shared scripts. A verified user and matching origin are required for billing actions.
- Added raw-byte signature verification and a D1 event ledger. D1 batches reconcile subscription and payment separately using event timestamps. Access requires a linked completed checkout and the intersection of paid and active periods. Return destinations do not grant access.
- README and CLAUDE cover setup and boundaries. IMPROVE records external validation and disclosure work.

Tests run:
- Local D1 — PASS. Applied 0003 and 0004 and confirmed repeat runs found no pending migrations. npm run typecheck — PASS. npm run test -- --maxWorkers=2 — PASS, 112 tests across 17 files including 8 billing tests with mocked Paddle and in-memory SQLite. npm run build — PASS.
- npm run dev on 3179 and npm run preview on 8819 — PASS in Ubuntu-22.04. Both served all 22 public documents, healthy API, sitemap, PDF worker with JavaScript MIME, both 301 redirects, sign-in and sign-out. Anonymous account redirected to sign-in. Preview packaged 22 static documents and sitemap.
- Both servers with synthetic Better Auth and D1 — PASS. Account rendered both prices with no-store. Monthly, annual and portal rejected anonymous requests (401) and foreign origins (403). Altered webhook returned 401. Signed sequence returned 200, seven unique records after duplicate delivery. Observed Free before subscription, Pro on matched payment, Free after failure despite older payment, Pro after recovery and Free after cancellation despite stale active event.
- Automated Edge — PASS on dev and preview at 375 and 1280 with OS dark preference. All 25 routes fit. Two synthetic PNGs produced two free download actions. External requests stubbed, no observed uploads, ad requests or browser errors. Checked a sanitized account fragment from preview at both widths and reviewed its mobile screenshot. No server errors or tested synthetic secret patterns in logs, no tested key names or markers in public JS. Removed temporary synthetic vars.
- Full working-tree git diff --check — FAIL only in generated .open-next/server-functions/default/handler.mjs. Excluded generated output. Original stash and bundle preserved.

Not tested:
- Real Google login deferred by owner. Paddle-hosted checkout, portal, real notification deliveries and sandbox payments — NOT RUN. No owner sandbox credentials, catalog, hosted checkout or reachable notification destination. Full manual editing, printing and physical-device checklist — NOT RUN. Automated coverage above is limited to changed flows and public regressions.
- No merge, deployment, live billing, or production verification. Keep the billing PR in draft.

Commit/PR:
- `e9c6647` Add Paddle sandbox checkout, customer portal and verified D1 entitlements. [Draft PR #46](https://github.com/asad-bukhari/photoshop-opt-website/pull/46) targets Phase 1. Staged git diff --check passed for all 13 files.

## 2026-12-26 — Pro Phase 1 authentication and access control

Status: TESTED locally with synthetic sessions. Google consent and callback pending owner credentials.
Branch: `feature/pro-auth-foundation` from fetched `origin/main` at `bd11773`

Goal:
- Add optional Google accounts and server-verified Pro access while keeping every free workflow anonymous, including multi-image compression. All file processing stays in the browser. Defer billing and both bulk tools until authentication passes.

Plan after owner approval:
1. Update `.gitignore` first for `.dev.vars` and `.dev.vars.*`. Verify both with git check-ignore before local setup. Put placeholders only in README.md. Add better-auth to package.json and package-lock.json using the existing Node environment. Confirm native D1 support and Worker compatibility. No ORM, passwords or extra services.
2. Configure a local DB binding in wrangler.jsonc and type the environment. Enable local OpenNext bindings in next.config.ts for dev as needed. Keep ASSETS first, standalone output, DNS flags and existing headers. Never target remote D1. Verify dev and preview use the intended local database.
3. Add numbered SQL under migrations/ matching the installed Better Auth user, account, session and verification schema, including constraints and indexes. Add a separate migration for subscription and entitlement records keyed to user IDs with status, validity bounds and revocation. No default grants or public grant endpoint.
4. In lib/auth/ create server-only Better Auth instances from request-scoped Worker bindings to avoid cross-request state. Pass DB directly. Use explicit base URL and trusted origins, Google only, HTTP-only SameSite=Lax session cookies with Secure on HTTPS, origin and OAuth state validation and local return destinations. Mount dynamic GET/POST in app/api/auth/[...all]/route.ts. Keep credentials, tokens and callback parameters out of logs.
5. Add /sign-in, /sign-out and /account under app/ with the existing light design and native links. Require POST for sign-out. Keep account data dynamic, private and uncached. Show only necessary profile and access fields. Keep app/layout.tsx session-free and avoid global middleware. Verify scripts/static-pages.mjs never packages personalized output.
6. Implement a reusable server guard in lib/auth/ that validates the session against D1 and checks current access by session user ID. Deny missing or expired sessions (401), free, expired or revoked access (403) and fail closed on storage errors. Ignore client roles, local storage, redirects and KV. Test with local synthetic records only. No real Pro grants in this phase.
7. Update README.md, CLAUDE.md and WORKLOG.md with setup, schema, routes, checks and limitations. Review account data collection, analytics exposure and retention with owner before changing legal or privacy copy or releasing. Stage only intended source and docs for one Phase 1 PR.

Manual configuration:
- Owner to configure Google OAuth consent, test users and a Web application client. Register http://localhost:3000/api/auth/callback/google and the exact preview equivalent (proposed http://localhost:8787/api/auth/callback/google). Use matching localhost origins and set BETTER_AUTH_URL to the active origin.
- After ignore checks, set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and a strong random BETTER_AUTH_SECRET privately in local Worker vars. Never send values in chat. Keep production credentials separate.
- Future release requires separate approval for production D1 provisioning, binding and migrations, Worker secrets, https://zaibitools.com as base origin and https://zaibitools.com/api/auth/callback/google as Google redirect. No production actions in Phase 1.

Checks planned:
- Apply migrations locally on a fresh database, repeat for no pending migrations and inspect schema. Exercise Google login, rejected callback/origin, logout, expired and revoked sessions, cross-user isolation, forged client claims, free denial, active and expired fixtures and D1 failure. Check cookies and cache headers. Record OAuth gaps if credentials are unavailable.
- Run npm run typecheck after code changes, npm run test including guard cases, npm run build, npm run dev and npm run preview. Check all 22 existing documents including 15 tools, new routes, health, redirects, headers, sitemap and PDF worker MIME. Repeat preview requests signed in and anonymous to catch Worker errors and static delivery regressions.
- Check 375 and 1280 px, light-only UI, existing manual tool checklist with synthetic files, no uploads or ads, console and server errors, and no secrets in browser output or logs. Review git diff --check and exclude generated output.

What changed:
- Original checkout switched from docs/record-remove-ads-deploy. Preserved the named pre-Pro stash and untracked zaibi-redesign-release.bundle.
- Ignored Worker vars and local D1 state before creating synthetic configuration. Added Better Auth 1.7.32 with request-scoped D1, Google-only POST sign-in, GET callback, POST logout and fixed destinations. Other auth endpoints return 404. Added two SQL migrations and a server guard with Vitest coverage.
- Added dynamic sign-in, account and sign-out pages and a native footer link. Public layout has no session lookup. README and CLAUDE document setup and boundaries. IMPROVE records the privacy discrepancy. No legal text changed.

Tests run:
- `git diff --check` — PASS for the plan. HEAD, FETCH_HEAD and origin/main matched bd11773.
- Local Wrangler D1 — PASS. Applied 0001_auth and 0002_access. Repeat returned "No migrations to apply!".
- npm run typecheck — PASS after installation and final route changes. Earlier TS2307 occurred while better-auth was still installing. Restored existing peer packages with normal offline npm install after initial registry delays.
- npm run test — PASS, 104 tests in 16 files, including 3 access tests using synthetic identities and in-memory SQLite.
- npm run dev — PASS in Ubuntu-22.04 on 3179 (3165 occupied). All 22 public documents returned 200 including all 15 tools. Health healthy, sitemap 200, PDF worker 200 application/javascript, both legacy redirects 301. Sign-in/out 200, anonymous account 307 to sign-in, GET sign-out API and get-session 404. Final dev log had no server errors.
- Local synthetic Better Auth sessions through D1 — PASS. Account rendered Free, Pro then Free after revocation, no session token in HTML, no-store responses. Logout 200 and expired session both resulted in 307 to sign-in. Foreign origin 403. Google initiation returned accounts.google.com and HttpOnly cookie. Invalid state redirected to sign-in.
- Automated Edge with external requests stubbed — PASS at 375 and 1280 px with dark OS preference on 22 public and 3 account routes. No horizontal overflow, dark class, console errors, observed uploads or ad requests. Two synthetic PNGs produced two download controls without login. Reviewed sign-in and sign-out screenshots.
- npm run build — PASS on a separate retry limited to two CPUs. Interrupted the first concurrent build when WSL stopped responding. npm ci --dry-run --offline --ignore-scripts --no-audit --no-fund completed successfully.
- npm run preview — PASS on localhost:8819. OpenNext packaged 22 documents and sitemap. Repeated the dev route, synthetic auth and Edge checks successfully. PDF worker 200 text/javascript. Signed-in requests to /, /about and /image-compressor had ETags, SAMEORIGIN, no user email and no Set-Cookie. Account replies private and no-store.
- No matches for tested secret identifiers or synthetic secret marker in client JavaScript. No synthetic secret marker or 96-character hex string in final dev, build or preview logs. Removed temporary local Worker vars.
- Full git diff --check after preview — FAIL on generated OpenNext whitespace (including .open-next/server-functions/default/handler.mjs). Generated .open-next and .wrangler changes left unstaged. git diff --cached --check — PASS for all 21 intended files.
- Manual checklist — NOT RUN in full. Automated checks do not cover all editing, download, physical device and print scenarios. Real Google consent, callback and account creation — NOT RUN because owner OAuth configuration was unavailable.

Commit/PR and follow-ups:
- `31ae95e` Add optional Google authentication and server-side Pro access with local D1. [Draft PR #45](https://github.com/asad-bukhari/photoshop-opt-website/pull/45).
- No merge or deployment. Production unverified. Before release resolve the privacy disclosure, configure real OAuth and test Google sign-in. No billing or bulk tools started.

## 2026-12-26 — Verify static page release

Status: DEPLOYED. Documentation branch docs/verify-static-43.

Plan: verify the merged source, asset delivery, routes and downloads in production, and document any remaining risk.

- [PR #43](https://github.com/asad-bukhari/photoshop-opt-website/pull/43) merged at bd11773 with the same tree as a56e097. The previous Worker remained active after merge, so the authorized npm run deploy fallback published version 5e0687d4-bef0-459f-8745-5a94dd84e54a to optipack-portal. Wrangler showed 100% traffic. Automatic publishing remains unverified.
- The original local preview restarted during the deployment build and hit a local SQLite lock after passing its tests. An isolated Wrangler preview on 8811 passed all 26 requests. No production storage changes.
- The first production probe required ETags even though Cloudflare omitted them on all 22 HTML pages. Verified asset cache headers and absence of X-Powered-By instead. Seven 26-request rounds on zaibitools.com and one on workers.dev passed, including policies, analytics markup, canonical tags, redirects, health and sitemap. PDF worker MIME and portrait hash passed separately. No CPU or cross-request errors appeared during the sampled Worker tail.
- Parallel Edge attempts had navigation resets, QUIC protocol errors and timeouts. Sequential Edge with QUIC disabled in the test browser passed 54 real downloads. Default Edge navigated from home to the compressor at 320, 375 and 1280 px with zero RSC requests. Sequential default Edge reruns passed 54 downloads with signature checks across all 18 pages at the three widths. The 20 KB demo saved 19,767 bytes on one tap and reset correctly.
- Physical devices, full manual checklist and other networks NOT RUN because unavailable. Long-term reliability is unverified. Track transport errors separately. Typecheck, unit tests, dev and build NOT RUN again on this docs-only branch. See previous entry for application checks.

## 2026-12-26 — Static delivery for public pages

Status: TESTED on fix/static-tool-pages. Owner approved implementation and deployment.

Goal: stop intermittent 500 and 503 responses on PR #41. Worker logs showed exceeded CPU and cross-request promise failures while prerendered pages still passed through OpenNext.
Plan: package static documents, sitemap, headers and redirects from Next manifests in scripts and package.json. Replace next/link with ordinary anchors to avoid RSC requests. Retain dynamic health and fallback. Check for stale content, missing security headers and broken navigation. Run dev, typecheck, tests, build, preview, repeated route and download checks, then deploy after PR merge and repeat live.

Result: scripts/static-pages.mjs publishes 22 prerendered HTML documents, sitemap and manifest-derived policies. Ordinary page links bypass the Worker rendering path. No new dependencies or Worker configuration changes.
Tests: npm run typecheck, test (101/101), build, dev on 3165 and preview on 8810 passed. Checked home, About, all tools, KB pages, legal pages, sitemap, health, redirects, PDF worker and portrait. Six preview rounds passed all 156 requests including headers and analytics. Edge downloaded 36 files at 375 and 1280 px. Home to compressor navigation passed at 320, 375 and 1280 with no RSC fetches. Physical devices and full manual checklist NOT RUN. No devices available. Production pending merge.

## 2026-12-26 — Mobile release #41 production verification

Status: DEPLOYED. Verification branch `docs/mobile-release-41`.

Plan: merge the approved and tested head, check Workers Builds, verify production downloads and document the result.

- [PR #41](https://github.com/asad-bukhari/photoshop-opt-website/pull/41) merged 8c0ec4e into main at c6d9883ea400caad9ffbc5dc8af6f322cccf9353. GitHub reported no checks. The merge tree matched the tested branch.
- No automatic publish was observed before fallback. With owner authorization to deploy, ran npm run deploy from the tested WSL source. Wrangler confirmed optipack-portal version 88f71f67-5ce1-4395-9fc5-2e98a4b92b83 at 100% traffic. Workers Builds configuration remains unverified (I-08).
- Production HTTP checks passed on home, About, 15 tools, three KB pages, privacy, terms, health, sitemap, PDF worker and two redirects. Verified analytics markup, portrait hash and both rendered portraits. Live 375 px demo downloaded 19,767 bytes after one tap. CNIC PDF and PNG worked.
- Live Edge download checks passed for all 54 combinations of 18 pages and 320, 375 and 1280 px after retries. PDF to JPG timed out waiting for the action at 375 px, then passed on a fresh file at all widths. CNIC and Merge PDF returned HTTP 503 once each at 1280 px. Fresh navigation and actual downloads passed on retry. Repeated HTTP sweeps then returned intermittent 500 and 503 responses on multiple pages including home and the workers.dev fallback. Health stayed green. Worker tail confirmed CPU time limit errors and attempts to settle promises from ended requests. Production verification FAILED for reliability. No change made to hosting settings.
- Physical devices, exhaustive manual checklist and participant study NOT RUN. No devices or participants available. Local dev, typecheck, tests and preview NOT RUN again for this documentation-only branch. See prior entry for tested source. Production build passed.

## 2026-12-26 — Simple mobile workflows

Status: TESTED locally on feature/simple-mobile. Owner approved all five phases and one-tap downloads.

Plan: pilot automatic compression and strict byte checks in ImageOptTool and imageOptimizer. Add shared mobile actions, compact previews and expandable help. Adapt all remaining tools and task shortcuts in HomeHub. Preserve existing SEO, manual GPS, analytics and browser-only processing. Test failure recovery, stale results, keyboard clearance, downloads, routes, unit tests, build and preview. Record gaps in real device and participant testing before staged rollout.

Changes
- Added strict decimal compressor limits, oversized recovery and automatic processing. Added ToolWorkspace for mobile actions, expandable controls and help, plus shortcuts and search aliases across the 15-tool directory. Kept manual GPS and explicit file saving. Fixed stale results after editing PDF settings or rotating scans.
- Documented the workflow in README and CLAUDE and the real-device pilot in IMPROVE.

Checks
- Ubuntu-22.04 WSL offline npm ci, npm run typecheck, npm run test (101 passed in 15 files), npm run build and npm run preview passed. git diff --check passed.
- npm run dev on 3165 and local OpenNext preview on 8802 passed HTTP checks for home, About, all tools, three KB pages, privacy, terms, health, sitemap and PDF worker MIME. Checked legacy redirects, analytics markup and portrait hash.
- Edge at 320, 375 and 1280 px on preview completed 54 downloads with file signature checks and no horizontal overflow. CNIC used PNG. At 375 px the 20 KB demo produced 19,767 bytes after one download tap. No automatic save. Checked bad files, reset, oversized PNG recovery, batch comparison, rapid changes, keyboard focus, help links, PDF reorder and scan invalidation. Fixed a disclosure hydration warning on fragment navigation. Dev browser run at 375 px showed no file upload. Preview automation blocked external requests.
- Manual review limited to selected screenshots. Full manual checklist, physical Android and iPhone tests, five novice sessions, analytics comparison and production verification NOT RUN. Devices, participants and analytics data were unavailable. Check keyboard clearance and file discovery before rollout. Await owner approval for merge and deployment.

## 2026-12-26 — GPS Photo Stamp production release

Plan: merge approved PR #39 at 2251970, verify the merged tree, check automatic deployment and use the authorized manual fallback if needed. Check Worker version, production routes, logo position and JPG downloads. Preserve existing settings.

Status: DEPLOYED. Evidence branch docs/gps-deploy-verification.

- [PR #39](https://github.com/asad-bukhari/photoshop-opt-website/pull/39) merged at bd53ce77f42ecdd5c8263587296cc39f74122c72. Identical tree to approved 2251970. No GitHub build check appeared and previous Worker remained active. Automatic deployment unverified.
- Clean merge archive in WSL passed offline npm ci, typecheck and 96 tests. npm run deploy built and deployed optipack-portal manually. Wrangler confirmed 100% on 7170ea1f-760d-4e3c-a691-5d7dda15eed2 at 11:13:43 UTC.
- Production PASS for home, About, all 15 tools, KB pages, privacy, terms, healthy API, sitemap, JS worker and portrait. Legacy redirects 301. Homepage links to the tool. Conota blob matches 9dba3fe5c00bbda4b0f4bcdbe134f453d708143d.
- Direct Edge checks PASS at 320/375/1280 px. Verified 15 px top/right margins and decoded custom logo placement in downloaded JPGs. Chrome direct navigation failed with ERR_QUIC_PROTOCOL_ERROR and ERR_CONNECTION_RESET here. Playwright request forwarding passed at 320/375 but timed out at 1280. Cause unknown.
- Dev and preview NOT RUN again on identical tested tree. Physical device checklist NOT RUN. No settings edits.

## 2026-12-26 — GPS stamp logo positioning

Status: TESTED on feature/gps-photo-stamp (PR #39).

Plan: reuse the Conota repository PNG and original top-right placement, separate logos from text in the Canvas renderer, add custom placement controls and test geometry, reset, JPG export, narrow screens and asset loading. Preserve manual coordinates and local processing. Check types, unit tests, build, dev and preview.

- Verified public/conota-logo.png against original logo.png blob 9dba3fe5c00bbda4b0f4bcdbe134f453d708143d. Conota uses 150 × 60 bounds with 15 px top/right insets where space permits. Custom logos support tap placement, X/Y and size controls. Removal and restoration supported.
- PASS typecheck, 96 unit tests, build, dev (3155) and OpenNext preview (8796). Both route sweeps returned 200 for home, About, 15 tools, KB pages, privacy, terms, health, sitemap and JS worker. Both redirects returned 301.
- Chrome on both servers at 320/375/1280 px measured 150 × 38 at (795,15) on a 960 × 650 image. Confirmed custom logo color at tapped center in decoded JPEGs, restore, remove and reset. Initial test script failed scrolling and ambiguous range selection. Rerun passed with explicit scrolling and named slider. Physical device tests and deployment NOT RUN, browser automation only and merge pending.

## 2026-12-26 — GPS Photo Stamp

Status: TESTED on feature/gps-photo-stamp. Owner approved the proposed tool.

Plan: add the registry entry, route, metadata, sitemap, component, types, Canvas utility and tests for single-photo capture, manual coordinates only (owner decision, no permissions change) and address, date, styles, custom logo and local JPEG export. Watch permission races, invalid coordinates, memory limits and privacy. Check TypeScript, tests, build, dev and preview, responsive layouts and synthetic downloads. Update project docs. Batch and maps deferred.

Implemented manual location, date/time, three layouts, logo, color, size and opacity controls, live Canvas preview and JPEG output capped at 4096 px per side. No new dependencies or permission changes.
- PASS in Ubuntu-22.04 with a clean source copy and offline npm ci. npm run typecheck, npm run test (94 tests across 15 files), npm run build and npm run preview completed.
- npm run dev (3155) and preview (8795) PASS. Home, About, all 15 tools, three KB pages, privacy, terms, health, sitemap and PDF worker returned 200. Health healthy, JS MIME correct, both legacy 301 redirects correct. No dev server errors observed.
- Automated Chrome PASS at 320, 375 and 1280 px with dark OS preference. Light UI, no horizontal overflow, invalid coordinates blocked, manual values, layout changes, size, color, opacity, logo removal, reset and real JPG downloads (29,231 bytes). No photo upload observed. Preview also rejected a corrupt JPG and showed the canonical URL and directory links. Reviewed screenshots.
- Full human checklist and physical camera capture NOT RUN, desktop browser only. Deployment NOT RUN pending merge approval. Updated README, CLAUDE, AGENTS and IMPROVE.

## 2026-12-26 — Clean up creator portrait

Status: TESTED — private preview updated
Branch: `fix/creator-photo-mark` (stacked on creator branding)

Goal: remove the small lower-right mark from the owner's profile photo at the owner's explicit request. Use the edited image for the About page and homepage card.

Plan: use the supplied portrait as the edit reference; preserve the same professional composition. Save the edited copy as optimized local WebP with a new filename to avoid stale browser caches. Keep the original uploaded photo unchanged; supersede the prior website asset. Check the About and homepage images and rebuild the private preview only.

Result: the owner-requested mark is no longer visible on the generated cleanup copy. Minor fine portrait details may differ due to the image edit; original supplied photo remains intact. New local asset `public/asad-bukhari-profile.webp` is 768×768, 27,348 bytes without EXIF. Creator asset path changed so both About and homepage use the new image; old web asset superseded.

Checks: TypeScript PASS, 89 unit tests PASS, dev route/creator interaction checks PASS at 320/375/1280 px, production build PASS (existing dependency advisory remains). Browser confirmed the new image rendered on About and homepage in the production build; inspected About screenshot. Static private preview built and published, no production merge/deploy. `git diff --check` PASS.


---

## 2026-12-26 — Creator branding

Status: TESTED — private preview; production not deployed
Branch: `feature/creator-branding` (stacked on the locally reviewed redesign and new tools)

Goal: add owner-approved personal branding in three places — slim global footer credit, a small homepage creator section, and a dedicated About page. Owner provided a portrait for this project.

Plan:
- Centralize public creator facts (name, full-stack developer title, public GitHub and LinkedIn profile links) and use the provided portrait as a compressed web asset without embedded EXIF. Do not publish private contact information.
- Add responsive creator profile page with restrained professional bio, project focus and external links; metadata and canonical route, discoverable sitemap entry.
- Add subtle homepage card near the bottom and footer About link/creator credit without disrupting any tool interactions.
- Verify actual responsive page, picture and links, all 14 tool routes, TypeScript, tests and production build; update private preview, not the production site.

Risks: do not invent professional credentials or testimonials; no external image loads or analytics changes, no production deployment or GitHub push without authorization and working access.

What changed:
- `lib/data/creator.ts` holds the owner-approved identity, professional title and public profile links. Bio reflects the public GitHub profile; no private contact details are included.
- `/about` adds a responsive profile page with portrait, short professional introduction, GitHub and LinkedIn buttons, focus areas, and a Zaibi Tools project card. Canonical metadata and ProfilePage/Person JSON-LD use the same profile information.
- `MeetCreator` at the bottom of the homepage and a compact footer credit/“About the creator” link help visitors discover the creator without distracting from the 14 tools.
- The owner-supplied portrait is served locally as 768×768 WebP, 34,732 bytes, no embedded EXIF. Original upload remains unchanged; no external image service or face editing used.
- Included the About page in the production sitemap.

Checks:
- `npm run typecheck` PASS; `npm run test` PASS: 14 files, 89 tests.
- `npm run dev`: 21 page routes and health API returned 200 at 375 and 1280 px; 19 non-legal page routes at 320 px. No horizontal overflow or JavaScript page errors.
- Browser smoke at 320, 375 and 1280 px: homepage “About Asad” link, About heading and 768×768 decoded portrait, public profile hrefs, ProfilePage schema, tools link and global creator footer link all passed. Screenshot inspection of both viewports completed.
- Production `npm run build` PASS; existing dependency advisory remains. No dependencies or tool engines changed; full file-processing regressions were covered in the preceding tool batch, not repeated for this content-only revision.
- Separate static private preview built and published successfully; production domain, analytics configuration and GitHub main untouched.
- `git diff --check` PASS.

Docs updated: `WORKLOG.md`, `README.md`, `AGENTS.md`.

Follow-up: owner review of bio, links and portrait in private preview before production release; GitHub integration write access remains unavailable.


---

## 2026-12-26 — Three new browser-only tools

Status: TESTED — private preview; production not deployed
Branch: `feature/expanded-tools` (stacked on the locally reviewed redesign)

Goal: implement FPSC Photo Maker, Increase Image Size in KB and Signature Background Remover. Owner initially selected four then specifically asked to skip HEIC; no HEIC route or dependency added.

Plan:
- Add separate tool routes, registry entries, metadata, JSON-LD and client-side components; existing site automatically picks up the registry entries in navigation, home directory and sitemap.
- FPSC: recent passport-style JPEG strictly below 30 KB per the official FPSC guide; no invented fixed pixel requirement. Target 29 KB, validate byte size, state limits and link official guide.
- Increase JPEG size: use standard JPEG metadata segments for exact byte growth without altering visible dimensions, verify output validity and disclose that larger file size does not improve visual quality; avoid arbitrary trailing bytes or misleading compliance guarantees.
- Signature cleaner: use Canvas-based paper/ink separation, strength slider, trim and transparent PNG or white JPG output for the user's own/authorized signature; no authentication or signature generation claims.
- Run TypeScript, Vitest pure logic, Next build, route and browser tests including synthetic inputs. Publish only the private review copy and deliver updated patch. No production deployment or GitHub write without access.

Risks: exact bytes, file format validity, output privacy, large images on mobile and accurate official requirements. Never upload selected files or introduce external processing.

What changed:
- Three new tool routes/components/engines: FPSC Photo Maker, Increase Image Size in KB and Signature Background Remover. Owner explicitly declined HEIC after initial selection; no HEIC code, runtime dependency or new third-party script added.
- FPSC tool outputs verified JPEG under 30,000 bytes, targets 29,000 bytes, supports optional portrait crop, and links the official FPSC guide. No fixed pixel requirement or acceptance guarantee claimed.
- Exact size increaser uses valid JPEG COM segments and validates decoded dimensions and actual byte count; PNG/WebP can be encoded to JPG first. Decimal KB is explicit; original JPEG metadata remains and no quality improvement or portal acceptance is promised.
- Signature cleaner adjusts paper removal, trims optional blank space, previews and exports PNG with alpha or white JPG; clear authorized-signature and processing-limit notices.
- Registry, home popular tasks and new badges, canonical metadata, JSON-LD, sitemap and shared navigation expose the new tools; existing 11 tools and URLs retained.

Checks:
- TypeScript PASS; Vitest PASS: 14 files and 89 tests (20 new tests).
- Production `npm run build` PASS; sitemap output contains all three canonical new URLs. Next.js emitted the previously noted dependency advisory; dependency versions unchanged.
- First dev attempt interrupted by existing Next.js security reminder; retry succeeded. All 20 page routes and health API returned 200 at 375/1280 px; all 18 non-legal page routes tested at 320 px returned 200. No horizontal overflow or page errors.
- Chromium interaction smoke on production build at 375 px — PASS all 14 tools plus directory search/category/navigation, 16 non-empty downloads. FPSC portrait fixture output 6,548-byte valid JPEG (622×800), below 30,000; enlarged JPEG exactly 20,000 bytes with original 320×180 decoded pixel values identical; invalid smaller target rejected. Signature PNG 569×156 with actual transparency/visible ink, and JPG same dimensions with solid white background. Earlier dev assertion incorrectly selected both the route announcer and error notice; corrected test passes on production build. No non-GET requests or page errors; only existing analytics script GETs observed and intercepted to avoid test traffic.
- Baseline and progressive JPEG engine separately verified with synthetic images at 100,000 bytes, identical decoded pixels and dimensions.
- Private static preview built successfully, analytics excluded in review copy. Visual checks at mobile and desktop; all three new routes open correctly.
- `git diff --check` PASS for intended changes. No production deploy. Full device/print/format variations and Cloudflare Workers preview not run.

Docs updated: `WORKLOG.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`, `IMPROVE.md`.

Commit/PR: local stacked feature branch; GitHub write access previously denied. Source patch and refreshed private preview for owner review. No production merge or deployment.

Follow-ups: owner review and GitHub write access before PR. Separate dependency security review remains recommended before deployment. HEIC explicitly skipped; consider other growth tools only after owner approval.


---

## 2026-12-26 — Visual identity and logo revision

Status: TESTED — private preview revision; production not deployed
Branch: `feature/mobile-first-redesign` (continued after first preview)

Goal: respond to owner feedback with a clearly different visual identity and a custom scalable logo, while making discovery compact and usable on mobile.

Plan:
- Create a vector mark and wordmark, use them in navigation/footer, and provide the new mark as the browser icon.
- Introduce a blue-and-navy palette, an expressive but compact welcome section, category-colored tool tiles, and visually differentiated action panels.
- Preserve every existing tool, URL, privacy claim, local-only processing, and analytics/deploy configuration. No new tools or dependencies in this visual revision.
- Verify TypeScript, unit tests, production build, route responsiveness and representative browser workflows; update private preview only. Production branch upload remains blocked by GitHub integration permission.

Risks: check color contrast, keyboard focus, mobile tile readability and navigation; never change tool output or privacy behavior. Owner has requested a visibly new design and logo.

What changed:
- Original vector Zaibi mark and wordmark assets in `public/zaibi-mark.svg` and `public/zaibi-logo.svg`; header/footer share `BrandLogo`, favicon metadata uses the mark.
- Dark navy-to-blue welcome panel, cobalt actions, blue/purple/coral category accents, three compact mobile quick starts and two-column mobile tool directory. Desktop uses four-column cards at wide widths with descriptions still visible.
- Redesigned tool headings and dropzone icon treatment with existing shared components. All 11 tools, KB presets and URLs retained. No processing engines, dependency, analytics, privacy/legal copy or Cloudflare configuration changed.

Checks:
- `npm run typecheck` — PASS.
- `npm run test` — PASS: 11 files, 69 tests.
- `npm run build` — PASS; unchanged Next.js advisory reminder persists.
- `npm run dev` — PASS for 17 pages and healthy API at 375/1280 px; home, all 11 tool pages and three KB landing pages also passed at 320 px. No page overflow or JS page errors; no ad requests (analytics requests intercepted).
- Chromium interaction suite — PASS for search/filter, menu and keyboard focus, compressor and all 11 tool workflows; 12 non-empty synthetic downloads, no non-GET requests or page errors. Dark OS preference did not enable dark theme.
- Visual inspection of 375/1280 px home and mobile 20KB tool screenshots — PASS. New logo, tile layout, navigation and colors visible.
- Private static preview export built successfully, with analytics excluded to prevent metric pollution; logo assets included. Production deployment not attempted.
- `git diff --check` — PASS. Exact on-device Safari/Android, printing, exhaustive controls and Cloudflare Workers preview not run; no runtime/config change.
- Prior dependency audit identified 3 moderate package-level findings; the separate dependency review is still advisable.

Docs updated: `WORKLOG.md`, `README.md`.

Commit/PR: local feature branch only. GitHub integration rejected write access earlier, so owner review takes place in the private preview. No production merge or deployment.


---

## 2026-12-26 — Owner-authorized manual deploy

Plan: deploy an isolated archive of merged f61523d to the existing optipack-portal Worker via npm run deploy. Preserve settings and working files. Check version, traffic, routes, portrait and downloads for stale output or runtime errors.

Status: DEPLOYED manually from f61523d0f9861dcc45b99a9624417ac1094cf1fb (PR #37). Evidence on docs/zaibi-release-verification (PR #38).

- WSL npm ci and npm run deploy PASS. Wrangler confirmed optipack-portal version 3b470370-31c7-476a-bb77-1602aef5c28d at 100% on 2026-12-26 10:14:35 UTC. Automatic builds remain unverified.
- Production PASS. Home, About, all 14 tools, three compression landing pages, privacy, terms, health, sitemap, PDF worker and portrait returned 200. Health healthy. Legacy redirects 301. GA4 and Ahrefs present. Portrait blob a0426e89f718a4dcb2897a20cc260767eb27e7e4 matched.
- Chrome PASS at 375 and 1280 px for Home, About and 14 tools. New blue design and unmarked portrait visible. Mobile downloads verified by signature and bytes for FPSC JPEG 6568, enlarged JPEG 20000, signature PNG 3337, CNIC PNG 118472 and resized JPEG 6144. Full human checklist NOT RUN. Dev, typecheck, test and preview NOT RUN again because the release tree was unchanged and already verified below.

## 2026-12-26 — Production release verification

Status: MERGED as f61523d0f9861dcc45b99a9624417ac1094cf1fb. Production verification failed. Evidence branch docs/zaibi-release-verification.

Plan: verify the supplied branch against origin/main, review client processing, SEO and portrait, run clean install, audit, TypeScript, tests, dev, build and OpenNext preview. Check all tools at 375 and 1280 px and downloads. Preserve unrelated artifacts in the original checkout. Gate PR merge on checks, then verify Workers Builds and production. Track the strict 20 KB edge separately. Record release evidence in WORKLOG.md and the separate backlog in IMPROVE.md.

- Verified bundle prerequisite and fetched main 784abf10cc9c46b06039db6e411f1d2063452f92. Imported and pushed 75f627114896c578e913edc8d50e09a017a77c27 unchanged for [PR #37](https://github.com/asad-bukhari/photoshop-opt-website/pull/37). No package, redirect or hosting changes. No new upload, HEIC or ad code found.
- Ubuntu-22.04 npm ci PASS (391 installed), npm run typecheck PASS, npm run test PASS (89 in 14 files), npm run build PASS, git diff --check PASS. npm audit flagged 2 critical (cross-spawn, vite), 7 high (@node-minify/core, @opennextjs/aws, @opennextjs/cloudflare, glob, miniflare, wrangler, ws), 5 moderate (@node-minify/terser, minimatch, next, semver, terser). No dependency edits.
- npm run dev PASS on port 3142. Home, About, all 14 tools, 20/50/100 KB pages, privacy, terms, health, sitemap and JS PDF worker returned 200. Health healthy. Legacy image-opt and cnic-opt returned 301 to their original targets. No dev server errors. GA4 and Ahrefs present. Google collection traffic included stats.g.doubleclick.net/g/collect. No ad unit observed.
- Automated Chrome with dark OS preference at 375 and 1280 px showed light pages and no horizontal overflow on Home, About and 14 tools. Reviewed screenshots. Both creator images decoded, no visible Gemini mark, served blob a0426e89f718a4dcb2897a20cc260767eb27e7e4. Synthetic mobile downloads verified by file signatures and length for FPSC JPEG (6568), increase JPEG (20000) and signature PNG (3337). Full human manual checklist NOT RUN, automated coverage only.
- npm run preview PASS on 8791. OpenNext and local Wrangler returned the same route statuses, JS worker MIME and portrait hash. Chrome repeated both widths and all three downloads, plus resizer JPEG and CNIC PNG.
- Deployment check FAIL on Dec 26. Merge tree identical to 75f6271. GitHub showed no check runs or commit statuses. Initially unauthenticated. After WSL login, Wrangler whoami and deployments list succeeded. The latest optipack-portal deployment was 2026-12-15 05:59 UTC, version 40090d5d-8870-4bd8-a1a9-c36f0273ef98 at 100%. No deployment for the Dec 26 merge. Workers Builds dashboard NOT RUN, CLI deployment history does not establish the build failure cause. Subsequent recheck returned 503 on home, 500 on About and all three new tools, 404 on the portrait and 200 healthy on the health endpoint. No manual deployment or settings changes.
- Production health healthy. Chrome at both widths showed the previous homepage. Live resizer JPEG (6144 bytes) and CNIC PNG (118304 bytes) downloaded. About, all three new tools and portrait returned 404 on zaibitools.com and the optipack-portal workers.dev fallback, including cache-busting checks. Live new downloads NOT RUN because routes were absent. Follow up on I-08 and repeat after deployment. At 10:05 UTC a repeat production sweep also returned intermittent 500/503 responses across existing and new routes. Health still returned 200. CNIC recovered to 200 on retry, About and JPG to PDF returned 500. Cause unknown.

## 2026-12-26 — Mobile-first frontend redesign

Status: TESTED — awaiting review, not deployed
Branch: `feature/mobile-first-redesign`

Goal: make tool discovery and file workflows faster on mobile while preserving desktop usability, existing tools, URLs, local-only processing and analytics. Owner approved the redesign after reviewing the audit.

Plan:
- Refresh global light-theme tokens and spacing; redesign shared header/navigation, landing hub, and footer.
- Provide a searchable, compact registry-driven directory and priority links for exact-size compression, photo/signature resizing and CNIC printing. Keep all existing links and explanatory content discoverable.
- Compact the shared tool header and upload areas, and revise standalone compressor and CNIC presentation without changing processing engines, controls, or output behavior.
- Verify all routes, responsive layout at 375px and 1280px (also 320px), representative file workflows, typecheck, unit tests and production build.
- Commit intended UI and documentation files, push a feature branch and open a review PR; no merge or deployment without owner approval.

Risks: navigation, focus behavior and responsive stacking must remain accessible; preserve SEO content, canonical routes, metadata, analytics, privacy/legal text and Cloudflare configuration. No dependencies, ads, APIs or storage changes.

What changed:
- Refreshed the shared green light-theme palette, browser theme color, page spacing, and footer.
- Replaced the crowded header with three quick links on desktop and a categorized, scrollable Tools menu at all widths, supporting Escape, outside click and current-page indicators.
- Redesigned the home hub with quick starts for 20KB compression, photo/signature resize, and CNIC printing; searchable and filterable tool directory keeps all 11 tools represented. Explanatory content and popular-task links remain on the home page.
- Compact tool headings and file dropzones, shared page spacing and CNIC panel layout; added 20/50/100KB compressor shortcuts and a collapsible advanced dimension/EXIF section. Existing inputs, format selection, local processing engines, downloads, canonical URLs, legal/privacy copy, and both analytics tags are unchanged.

Tests run:
- `npm ci` — PASS; lockfile unchanged.
- `npm run typecheck` — PASS.
- `npm run test` — PASS: 11 files, 69 tests.
- `npm run build` — compiled and generated routes, first invocation exited after Next's security advisory nudge, retry PASS. The dependency security warning remains; do not treat a successful build as resolving it.
- `npm run dev` — PASS after the same advisory reminder. At 375 and 1280 px, all 17 page routes and `/api/health` returned 200; health JSON reported healthy. At 320 px the home, all 11 tools, and three KB landing pages returned 200. No horizontal page overflow or JavaScript page-error events across the tested routes. Light-only styling verified with dark OS preference during interaction tests. Dev server had no application error in the final run.
- Chromium interaction smoke tests at 375 px — PASS: navigation (including Escape focus return and link selection), search, empty state, category filtering, 20KB demo target and 50KB shortcut, advanced options, reset and WebP file selection. Synthetic JPEG/PNG and PDF fixtures produced 12 non-empty downloads across all 11 tools: JPEG/WebP compression (20KB result 20,094 bytes), conversion, crop, resizer, images-to-PDF, merge, split, scan cleanup, PDF-to-JPG, passport PNG and CNIC sample PNG. No page errors or non-GET requests observed; third-party analytics requests were intercepted locally to avoid polluting metrics, and no ad requests occurred. PDF.js worker loaded through the local server.
- Production-build screenshots captured at 375 and 1280 px using `npm run start`. Header/menu additionally tested at 320, 1024 and 1280 px with all 11 links and no viewport overflow.
- `npm audit --omit=dev` — 3 moderate package-level findings, including Next.js; 0 high or critical reported. Audit reports no automatic fix for Next. No dependencies changed. Separate security review/compatible upgrade recommended before production.
- `git diff --check` — PASS on intended changes.
- `npm run preview` — NOT RUN: no Cloudflare routing, HTTP header, build configuration or dependency changes; Next production build and browser verification completed.

Not tested:
- Exhaustive variations of existing image formats, print hardware, every setting, corrupted or protected documents, CNIC PDF CDN download, physical mobile Safari/Android devices, and external analytics delivery. Representative workflows succeeded; synthetic fixtures only, no user files.
- Cloudflare Workers Build and production deploy remain unverified because no merge/deploy was requested.

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`.

Commit/PR:
- Feature branch for owner review; no merge or deploy.

Follow-ups:
- Owner review; separately assess Next.js security advisories and compatibility before deployment. Consider PDF size compression, HEIC conversion, and task-specific photo/signature presets in a separate growth phase.

---

## 2026-12-15 — Remove all ads

Status: DEPLOYED
Branch: `chore/remove-ads` / `docs/record-remove-ads-deploy`

Goal:
- Remove every ad format from the site: Adsterra banner units, Popunder, and Social Bar.
- Keep Google Analytics 4 and Ahrefs Analytics and make the privacy/terms text and tool copy state that the site loads analytics only.

Plan:
- Remove the Popunder (`abscloud.org`) and Social Bar (`bauval.org`) script tags from `app/layout.tsx`.
- Delete `components/AdBanner.tsx`, `components/ResponsiveAd.tsx`, and `lib/data/ads.ts`.
- Remove ad imports and render slots from `components/tool/ToolPage.tsx`, `components/HomeHub.tsx`, `components/ImageOptTool.tsx`, and `components/CnicOptTool.tsx`.
- Update analytics/ads copy in `components/tool/ToolHero.tsx`, `components/SecurityModal.tsx`, `components/HomeHub.tsx`, `components/ImageOptContent.tsx`, `components/CnicOptContent.tsx`, `lib/data/tools.ts`, and `lib/data/initialData.ts`.
- Update `app/privacy/page.tsx` and `app/terms/page.tsx` to remove advertising data and network references, with owner approval.
- Update `README.md`, `CLAUDE.md`, `AGENTS.md`, and `IMPROVE.md`; record the changes in `WORKLOG.md`.
- Checks: `npm run typecheck`, `npm run test`, `npm run build`, `npm run dev` on all routes, raw-HTML absence checks, `git diff --check`.

Risks:
- Legal/privacy copy changes were explicitly approved by the owner.
- Existing `.open-next/` and `.wrangler/` worktree changes are unrelated and must not be staged.
- The shared layout and tool page components change, so every route's rendered HTML changes.

What changed:
- `app/layout.tsx`: removed the Adsterra Popunder and Social Bar scripts. Google Analytics 4 and Ahrefs Analytics remain unchanged.
- Deleted `components/AdBanner.tsx`, `components/ResponsiveAd.tsx`, and `lib/data/ads.ts`.
- Removed ad imports and render slots from `ToolPage.tsx`, `HomeHub.tsx`, `ImageOptTool.tsx`, and `CnicOptTool.tsx`.
- Replaced analytics-and-ads copy in `ToolHero.tsx`, `SecurityModal.tsx`, `HomeHub.tsx`, `ImageOptContent.tsx`, `CnicOptContent.tsx`, `lib/data/tools.ts`, and `lib/data/initialData.ts` with analytics-only copy.
- `app/privacy/page.tsx`: removed the ad delivery list item and Advertising section, updated the description/date, and listed Google Analytics 4 and Ahrefs Analytics.
- `app/terms/page.tsx`: removed third-party advertising, updated the third-party services wording, and updated the date.
- Updated `README.md`, `CLAUDE.md`, `AGENTS.md`, and `IMPROVE.md` (closed I-27 as obsolete). Existing WORKLOG history was not rewritten.

Tests run:
- `npm run typecheck` — PASS.
- `npm run test` — PASS. 11 files, 69 tests.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 21 pages generated.
- `npm run dev` — PASS. All checked routes returned 200: `/`, all eleven tool routes, `/compress-image-to-20kb`, `/compress-image-to-50kb`, `/compress-image-to-100kb`, `/privacy`, `/terms`, and `/api/health`. Raw HTML for all 17 page routes contained no ad patterns (`abscloud`, `bauval`, `highrevenueformat`, `atOptions`, `Advertisement`, or ads copy) and no ad iframes. Both analytics scripts were present on every page, no page had `class="dark"`, the updated privacy/terms copy was present with no advertising text, and `/api/health` returned healthy JSON. The dev log had no server errors.
- `git diff --check` on intended paths — PASS. Full-tree `git diff --check` still reports pre-existing trailing whitespace in `.open-next/server-functions/default/handler.mjs` from unrelated worktree changes.
- Manual checklist — NOT RUN. No browser is installed; HTTP and raw-HTML checks were run instead.
- Browser visual checks at 375 px and 1280 px — NOT RUN. No browser.
- Browser DevTools network/console and no-upload checks — NOT RUN. No browser.
- `npm run preview` — NOT RUN. No config, routing, header, asset, or dependency changes.
- Production deploy — PASS after merge. `npm run deploy` uploaded Worker version `40090d5d-8870-4bd8-a1a9-c36f0273ef98` at 2026-12-15T05:59:16Z after explicit owner authorization.
- Live check — PASS. `https://zaibitools.com` and `https://optipack-portal.asadbukhari65813.workers.dev` returned 200 for all 18 checked routes, with healthy `/api/health` JSON, no ad patterns or ad iframes, both analytics scripts present, no dark class, and updated analytics-only copy including the December 15, 2026 privacy/terms dates.

Not tested:
- Real browser rendering, mobile/desktop layout after removing ad slots, and DevTools network/console checks. No browser is installed.

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit `74c4f9e` — `chore: remove all ads`.
- Docs commit `2b117a1` — `docs: record ad removal commit and PR`.
- Merge commit `784abf1` — merge of PR #35.
- Deployed version: `40090d5d-8870-4bd8-a1a9-c36f0273ef98`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/35.

Follow-ups:
- Workers Builds did not publish the merge automatically; this deploy used the manual `npm run deploy` fallback (I-08 remains open).
- Real browser checks at 375 px and 1280 px remain manual because no browser is installed.

---

## 2026-11-20 — Add global Popunder and Social Bar ad scripts

Status: DEPLOYED
Branch: `feature/global-popunder-socialbar-ads` / `docs/record-global-ads-deploy`

Goal:
- Add Adsterra Popunder and Social Bar scripts so both formats load on every route, alongside the existing banner units.

Plan:
- Add both literal `<script data-cfasync="false">` tags to the root layout body in `app/layout.tsx`.
- Keep the existing banner iframe isolation and analytics scripts unchanged.
- Update `README.md`, `CLAUDE.md` and the `AGENTS.md` ad note.
- Checks: `npm run typecheck`, `npm run test`, `npm run build`, `npm run dev` and raw-HTML checks on `/`, `/image-compressor`, `/privacy`, `/terms`, `/api/health`.

Risks:
- The scripts are third-party requests; the owner supplied and approved them.
- Popunder and Social Bar are global formats, so they apply to legal pages as well as tool pages.

What changed:
- `app/layout.tsx`: added the literal Adsterra Popunder (`abscloud.org`) and Social Bar (`bauval.org`) `<script data-cfasync="false">` tags at the end of `<body>`, after `SiteShell`. Existing banner iframes, GA4 and Ahrefs scripts are unchanged.
- `README.md`: documented both global formats under "Analytics & ads".
- `CLAUDE.md`: extended the Adsterra gotcha with the global script placement.
- `AGENTS.md`: added an intentional-decisions note for the global formats.

Tests run:
- `npm run typecheck` — PASS.
- `npm run test` — PASS. 11 files, 69 tests.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 21 pages generated.
- `npm run dev` — PASS. `/`, all eleven tool routes, the three KB landing pages, `/privacy` and `/terms` returned 200 and each raw HTML response contained exactly one Popunder `src` and one Social Bar `src`. `/api/health` returned 200 healthy JSON (no scripts, as expected for a JSON endpoint).
- Dark-mode check — PASS. The home HTML had no `class="dark"`.
- Dev log — PASS. No server errors or warnings were logged.

Not tested:
- Actual Popunder/Social Bar rendering — NOT RUN. No browser is installed in this environment; the raw HTML is present but real ad delivery depends on the network and the Adsterra account.
- Visual checks at 375 px and 1280 px — NOT RUN. No browser.
- Browser DevTools network/console and the no-upload check — NOT RUN. No browser.
- `npm run preview` — NOT RUN. No config, routing, header or dependency changes.
- Production deploy — PASS. `npm run deploy` uploaded Worker version `3f530de3-5acd-45b3-8c7e-7c793b466299` after the owner authorized deployment.
- Live check — PASS. `https://zaibitools.com` and the `workers.dev` fallback returned 200 and both script `src`s are present on `/`, `/image-compressor`, `/cnic-photocopy`, `/privacy` and `/terms`. `/api/health` returned 200 healthy JSON without scripts, as expected.

Docs updated:
- `WORKLOG.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`. `IMPROVE.md` needed no change.

Commit/PR:
- Commit: `2edf95c` — `feat: add global Popunder and Social Bar ads`.
- Docs commit: `f27f822` — `docs: record global ad script commit and PR`.
- Merge commit: `16d8eb0` — merge of PR #33.
- Deployed version: `3f530de3-5acd-45b3-8c7e-7c793b466299`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/33.

---

## 2026-11-03 — Add Ahrefs Analytics to the raw HTML head

Status: DEPLOYED
Branch: `feature/ahrefs-analytics`

Goal:
- Install the Ahrefs Analytics script in the server-rendered `<head>` of every route so the Ahrefs "Recheck installation" check finds it in raw HTML.
- Keep the existing GA4 script unchanged.

Plan:
- Inspect `app/layout.tsx`, `next.config.ts`, `README.md`, `CLAUDE.md`, `AGENTS.md`, `IMPROVE.md` and `WORKLOG.md`.
- Add a `<head>` element as the first child of `<html>` in `app/layout.tsx` containing the Ahrefs script with `src`, `data-key` and `async`.
- Leave the body, GA4 scripts and CSP/security headers unchanged (no CSP is configured).
- Checks: `npm run lint`, `npm run build`, production server curl for `/`, `/image-compressor`, `/cnic-photocopy`; confirm Ahrefs and GA4 scripts are present.
- Update `WORKLOG.md`, `README.md`, `CLAUDE.md` and the `AGENTS.md` analytics note.

Risks:
- The Ahrefs script is a third-party request; it is approved by the owner for this task.
- `/image-opt` and `/cnic-opt` redirect to the real routes, so the checks use the real routes.

What changed:
- `app/layout.tsx`: added a `<head>` element as the first child of `<html>` with the literal async Ahrefs Analytics script (`https://analytics.ahrefs.com/analytics.js`, `data-key="nYIfq1Sq01WsE2PF+Z6tzw"`). The body and GA4 scripts are unchanged.
- `README.md`: documented Ahrefs Analytics in "Analytics & ads" and the raw-HTML requirement.
- `CLAUDE.md`: updated the layout analytics line to cover GA4 and Ahrefs.
- `AGENTS.md`: changed the GA tag note to an analytics-tags note that records the raw `<head>` requirement.
- `next.config.ts` has no Content-Security-Policy header, so no CSP change was needed.

Tests run:
- `npm run lint` — PASS (`tsc --noEmit`, no output).
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 21 pages generated; prebuild copied the pdf.js worker.
- Production server check — PASS with a warning. `npm run start` served `http://localhost:3000` and returned 200, but Next.js warned that `next start` does not fully support `output: "standalone"` and suggested `node .next/standalone/server.js`.
- `curl` check on `/`, `/image-compressor`, `/cnic-photocopy` — PASS. All three returned 200 with `analytics.ahrefs.com/analytics.js" data-key="nYIfq1Sq01WsE2PF+Z6tzw"` and `G-3QKCPR8SR3` present. A DOM string check confirmed the Ahrefs `src` and `data-key` are inside `<head>` and GA4 is outside `<head>` (in the body). The `/image-opt` and `/cnic-opt` paths returned 301 to `/image-compressor` and `/cnic-photocopy`.
- Server log — PASS. No server errors after the requests.
- Production deploy — PASS on retry. The first `npm run deploy` built successfully but the Cloudflare API upload timed out; the retry uploaded and deployed version `98cba33f-c659-4079-b213-72d7835188f5`.
- Live check after deploy — PASS. `https://zaibitools.com` and the `workers.dev` fallback returned 200 for `/`, `/image-compressor` and `/cnic-photocopy`; the Ahrefs `src` and `data-key` are inside `<head>` and GA4 remains in the body.

Not tested:
- Browser console errors — NOT RUN. No browser is installed in this environment. The server log had no errors, but that is not a browser console check.
- Visual checks at 375 px and 1280 px — NOT RUN. This change adds no UI.
- Ahrefs "Recheck installation" — NOT RUN. The owner performs the live check in Ahrefs.

Commit/PR:
- Commit: `72b0d88` — `feat: add Ahrefs Analytics script to head`.
- Merge commit: `99d6807` — merge of PR #31.
- Deployed version: `98cba33f-c659-4079-b213-72d7835188f5`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/31.

---

## 2026-10-31 — All planned tools built; final verification

Status: DEPLOYED
Branch: `docs/final-tools-verification`

Goal:
- Record the final state after all `TOOLS_PLAN.md` phases were built and merged.

What changed:
- No code. Final verification of `main` after PR #28.
- Tool count is eleven, plus three KB-target landing pages.

Tests run:
- `npm run test` — PASS. 11 files, 69 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 21 pages.
- `npm run preview` — PASS. All eleven tools, three landing pages, `/privacy`, `/terms`, `/api/health`, `/sitemap.xml` and `/pdf.worker.min.mjs` returned 200. The worker was served as `text/javascript` at 1,264,342 bytes. The sitemap had 17 URLs. The home page had no `class="dark"`.
- `git diff --check` — PASS.

Not tested:
- Browser tool flows, the real mobile/desktop header with eleven tools, print measurements, Lighthouse and DevTools upload checks. No browser or printer is installed.
- Production deploy: `npm run deploy` succeeded after explicit owner authorization. Version `769b3ab9-7e9a-4ae5-bef5-6ab5d2233a21` was uploaded at 2026-10-31T15:33:10Z.

Commit/PR:
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/29.

Follow-ups:
- Production verified at 2026-10-31 15:35 UTC: both `zaibitools.com` and the `workers.dev` fallback returned 200 for all eleven tools, the three KB landing pages, `/privacy`, `/terms`, `/api/health`, `/sitemap.xml` and `/pdf.worker.min.mjs` (1,264,342 bytes, `text/javascript`). The sitemap has 17 URLs; the home page shows all eleven tools and no dark class. Health is healthy.
- Workers Builds auto-deploy still did not publish a new version; this deploy used the manual fallback (I-08 remains open).
- I-08, I-32, I-34, I-35, I-37 and I-38 remain open.
- Verify each tool manually on a real phone and desktop before promoting the suite.

---

## 2026-10-31 — Crop and rotate image

Status: TESTED
Branch: `feature/crop-rotate`

Goal:
- Add `/crop-rotate-image` to crop one image with percentage sliders, rotate it in 90-degree steps and download JPG, PNG or WebP.
- Reuse the crop math from the scan tool and the converter quality helpers.

Plan:
- Extract `computeCropRect` and `rotatedDimensions` into `lib/utils/cropRect.ts`; keep the scan exports working.
- Add `lib/utils/cropRotate.ts`: cropped/rotated Canvas rendering with an optional preview cap and JPG/PNG/WebP encoding.
- Add the tool UI with live preview, rotate, crop reset, format/quality and download.
- Add the page, registry, home/nav/sitemap links and cross-links with the converter and resizer.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`.

Risks:
- Large photos can use memory; the preview is capped but export keeps the crop at source resolution.
- JPG flattens transparency to white.
- Rotation must swap dimensions for 90/270.

What changed:
- Extracted `computeCropRect` and `rotatedDimensions` into `lib/utils/cropRect.ts`; `scanPdf.ts` re-exports them so existing tests and imports still work.
- `lib/types.ts`: added `ImageRotation` and `CropPercent` aliases while keeping `ScanRotation`/`ScanCrop` compatible.
- Added `lib/utils/cropRotate.ts`: crop and rotation Canvas rendering with a preview cap, JPG white flattening, and PNG/WebP/JPG export.
- Added `components/CropRotateTool.tsx`: one image, four crop sliders, Rotate 90°, live preview, format/quality, output size and download.
- Added `components/CropRotateContent.tsx`: slider crop, rotation, formats and explicit limits.
- `app/crop-rotate-image/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, converter related link, home Photos group/popular task, nav/footer and sitemap.
- Docs: this entry, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 11 files, 69 tests (crop/rotation helpers remain covered by the scan tests).
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 21 pages including `/crop-rotate-image`; prebuild copied the pdf.js worker.
- `npm run dev` — PASS. All routes including `/crop-rotate-image` returned 200; one H1, expected title, related tools and limits; nav/home/sitemap updated; no dark class; no dev-log errors.
- `npm run preview` — PASS. New and existing routes 200; pdf.js worker 200 `text/javascript`; no build/server errors.
- `git diff --check` — PASS.
- Manual browser checks (crop sliders, rotation, JPG/PNG/WebP, transparency, large photo, download, 1280 px header fit) — NOT RUN. No browser is installed.
- Lighthouse — NOT RUN.

Not tested:
- Real cropped/rotated output, transparency and large-image memory were not inspected in a browser.
- The desktop header with eleven tool links was not visually checked at 1024/1280 px.
- Search Console indexing and production deployment (deferred).

Commit/PR:
- Commit: `31e2db4` — `feat: add crop and rotate tool`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/28.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- I-37: free-angle straightening is not implemented.
- I-38: audit the desktop header now that it has eleven tool links.

---

## 2026-10-31 — Image converter

Status: TESTED
Branch: `feature/image-converter`

Goal:
- Add `/image-converter` to convert one image between JPG, PNG and WebP in the browser.
- Reuse the image loading, object URL and download helpers.

Plan:
- Add `ImageConvertFormat`, a small Canvas converter and tests for MIME/extension/quality helpers.
- Generalise `useObjectUrl` to accept a Blob so the output preview URL is released.
- Add the tool UI with output format, quality, live result size and download.
- Add the page, registry, home/nav/sitemap links and cross-links.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`.

Risks:
- JPG has no transparency; fill white and state it.
- PNG ignores quality; show that clearly.
- Re-encoding drops EXIF; say so.

What changed:
- `lib/types.ts`: added `ImageConvertFormat`.
- `lib/utils/imageConvert.ts`: MIME/extension mapping, quality clamp, Canvas conversion with a white background for JPG and preserved transparency for PNG/WebP.
- `lib/utils/imageConvert.test.ts`: 2 tests; suite is now 69 tests in 11 files.
- `lib/hooks/useObjectUrl.ts`: now accepts any `Blob`, not only `File`, so converted-blob previews are released correctly. File callers are unchanged.
- `components/ImageConvertTool.tsx`: one-image input, JPG/PNG/WebP output, quality slider, debounced conversion, live preview, size comparison and download.
- `components/ImageConvertContent.tsx`: formats, transparency/quality and limits.
- `app/image-converter/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, home Photos group/popular task, nav/footer and sitemap.
- Docs: this entry, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 11 files, 69 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 20 pages including `/image-converter`; prebuild copied the pdf.js worker.
- `npm run dev` — PASS. All routes including `/image-converter` returned 200; one H1, expected title, related tools and limits; nav/home/sitemap updated; no dark class; no dev-log errors.
- `npm run preview` — PASS. `/image-converter` and existing routes returned 200; the pdf.js worker still returned 200 as `text/javascript`; no build/server errors.
- `git diff --check` — PASS.
- Manual browser checks (JPG/PNG/WebP conversions, transparency, quality, size, downloads, no upload) — NOT RUN. No browser is installed.
- Lighthouse — NOT RUN.

Not tested:
- Real converted files and transparency were not inspected in a browser.
- Search Console indexing and production deployment (deferred).

Commit/PR:
- Commit: `60fad46` — `feat: add image converter`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/27.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Crop/rotate is the next branch.

---

## 2026-10-31 — PDF to JPG

Status: TESTED
Branch: `feature/pdf-to-jpg`

Goal:
- Add `/pdf-to-jpg` with `pdfjs-dist` (D-5 approved on 2026-10-31), rendering every page to a separate JPG.
- Serve the pdf.js worker from our own origin and prove it under the OpenNext preview.

Plan:
- Install `pdfjs-dist`; copy its worker to `public/` on `predev` and `prebuild`.
- Add `lib/utils/pdfToJpg.ts`: load a PDF, set the local worker, render each page to JPEG at a chosen scale and quality, build stable file names.
- Add unit tests for quality, names and scales.
- Add `components/PdfToJpgTool.tsx`: one PDF, page count, scale, quality, sequential progress, per-page JPG downloads (no ZIP).
- Add the page, registry, home/nav/sitemap links and cross-links.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, worker MIME, bundle split, `git diff --check`.

What changed:
- `package.json` / `package-lock.json`: added `pdfjs-dist@6.4.299` (Apache-2.0).
- `scripts/copy-pdf-worker.mjs`, `predev` and `prebuild`: copy `pdfjs-dist/build/pdf.worker.min.mjs` to `public/pdf.worker.min.mjs`. The generated worker is gitignored but is produced by dev, build and OpenNext build.
- `lib/utils/pdfToJpg.ts`: dynamic `import('pdfjs-dist')`, local worker path, protected/broken file messages, page renderer with white background and JPEG encoding, page names.
- `lib/utils/pdfToJpg.test.ts`: 3 tests; suite is now 67 tests in 10 files.
- `components/PdfToJpgTool.tsx`: PDF input, page count/size, scale (1x/1.5x/2x), quality (High/Small), sequential rendering with progress, per-page download, worker cleanup.
- `components/PdfToJpgContent.tsx`: use cases, scale/quality, protected files and limits.
- `app/pdf-to-jpg/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, related links from split PDF, home PDF group/popular task, nav/footer and sitemap.
- Docs: this entry, `IMPROVE.md` unchanged, `README.md`, `CLAUDE.md`, `AGENTS.md`, `TOOLS_PLAN.md` (D-5 approved).

Tests run:
- `npm run test` — PASS. 10 files, 67 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 19 pages including `/pdf-to-jpg`. The prebuild copied the 1.3 MB worker.
- Bundle check — PASS. `pdfjs-dist` split into a 448 KB on-demand chunk and a 16 KB loader; neither is in the root main files or the home page.
- `npm run dev` — PASS. `/`, `/pdf-to-jpg` and all existing routes returned 200. The worker returned 200 with `application/javascript` and 1,264,342 bytes. The new page had one H1 and the expected title. No dev-log errors.
- `npm run preview` — PASS. The worker returned 200 with `text/javascript` and the same size from the OpenNext/Wrangler origin; every route returned 200; no build or server errors.
- `git diff --check` — PASS.
- Actual in-browser PDF rendering, protected PDF handling, large multi-page memory, page images in a viewer and Lighthouse — NOT RUN. No browser is installed.
- Manual checklist — NOT RUN for browser flows.

Not tested:
- Real PDF.js rendering and downloads were not exercised; the worker was only verified over HTTP.
- Search Console indexing and production deployment (deferred).

Commit/PR:
- Commit: `7a06964` — `feat: add pdf to jpg tool`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/26.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Next: image converter, then crop/rotate. Page thumbnails for merge/split can now use the same pdf.js worker.

---

## 2026-10-31 — Document scan cleanup

Status: TESTED
Branch: `feature/scan-cleanup`

Goal:
- Add `/photo-to-scanned-pdf`, a browser-only tool that turns phone photos of documents into a cleaner multi-page PDF.
- Reuse the shared image filters and `pdf-lib` path.

Plan:
- Add scan page types (rotation, crop percentages, filter mode) and default settings.
- Add `lib/utils/scanPdf.ts`: pure crop-rectangle and rotated-size math, scan filters (Original, Grayscale, B&W, Brighten), A4 page rendering at 150 DPI, and PDF assembly behind a dynamic `pdf-lib` import.
- Add tests for crop math, rotated dimensions and filter output.
- Add `components/ScanCleanupTool.tsx`: multi-image list, up/down reorder, remove, per-page rotate, crop sliders, filter buttons, live preview and one PDF download.
- Add `app/photo-to-scanned-pdf/page.tsx` with metadata, canonical, JSON-LD and shared `ToolPage`; state clearly that v1 has no automatic edge detection or perspective fix.
- Register the tool, add home/nav/sitemap links and cross-links with image-to-PDF.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`.

Risks:
- Phone photos are large; cap the working page at A4 150 DPI and process one page at a time.
- Filters and crop sliders could stutter; debounce the preview.
- Do not imply automatic deskew or OCR; the page must say the user crops manually.

What changed:
- `lib/types.ts`: added scan filter/rotation/crop/settings, page input and PDF result types.
- `lib/utils/scanPdf.ts`: pure `computeCropRect` and `rotatedDimensions`; `applyScanFilter` (Original, Grayscale, B&W, Brighten) reuses `applyImageFilters` and `clamp255`; Cropped sources are capped at 2400 px, rendered onto A4 pages at 150 DPI, and combined into one PDF with a dynamic `pdf-lib` import.
- `lib/utils/scanPdf.test.ts`: 6 tests for crop math, rotation and filter output. Suite is now 64 tests in 9 files.
- `components/ScanCleanupTool.tsx`: multi-photo list with thumbnails, selection, up/down order, rotate, remove, clear; per-page crop sliders and filter buttons; debounced live preview; per-page progress; PDF result download.
- `components/ScanCleanupContent.tsx`: A4/150 DPI behavior, per-page editing, an explicit "no automatic edge detection" section and limits.
- `app/photo-to-scanned-pdf/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, related link from image-to-PDF, home PDF group/popular task, nav/footer and sitemap.
- Docs: this entry, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 9 files, 64 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 18 pages including `/photo-to-scanned-pdf`.
- `npm run dev` — PASS. All tools, landing pages, legal pages, sitemap and health returned 200. The new page had one H1, expected title, three JSON-LD types, the no-edge-detection section, limits and related tools. Nav/footer include it; home PDF group shows four tools; sitemap lists it. No `class="dark"`, no dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served the new page and all existing routes with 200; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (multiple photos, crop sliders, rotate, each filter, preview, PDF pages, large phone photos, memory, viewer) — NOT RUN. No browser or device is installed.
- Lighthouse — NOT RUN.

Not tested:
- Real filter quality, crop/rotation accuracy, 150 DPI PDF output and multi-page memory were not exercised in a browser.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `4667667` — `feat: add document scan cleanup`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/25.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- I-36: automatic edge detection and perspective correction remain out of scope; revisit only with a proven on-device approach.

---

## 2026-10-31 — Passport photo sheet

Status: TESTED
Branch: `feature/passport-photo-sheet`

Goal:
- Add `/passport-photo-maker`, a browser-only tool that repeats a cropped passport photo on a 4x6, A4, Letter or 3R sheet.
- Reuse the crop math, print helper and PDF/image export path without uploading.

Plan:
- Add passport settings/grid types, paper sizes and photo presets (35 x 45 mm, 2 x 2 inch, custom).
- Add pure `computeGrid`, `resolveCopies` and `selectPositions`, with tests for each paper/photo combination and bounds.
- Add Canvas rendering at 300 DPI with a 200 DPI fallback, optional cut lines, auto or chosen copy count, gap and margin.
- Add PNG, PDF and Print actions. PDF uses `pdf-lib` behind a dynamic import; print reuses a generalized `printSheetMm`.
- Add the page, registry entry, related links, home/nav/sitemap updates and honest limits (no background removal, print at 100%).
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`.

Risks:
- 300 DPI A4 is a large canvas; fall back to 200 DPI with a visible note if allocation or encoding fails.
- Prints must be at 100% scale; the page must say so.
- Cropping is centered cover-crop; say that the tool does not remove backgrounds or straighten the photo.

What changed:
- `lib/types.ts`: added passport photo preset/paper types, sheet settings and grid types.
- `lib/data/passportSheet.ts`: paper sizes (4x6, A4, Letter, 3R), photo presets (35 x 45 mm, 2 x 2 inch), defaults.
- `lib/utils/passportSheet.ts`: pure `computeGrid`, `resolveCopies` and `selectPositions`; Canvas rendering at 300 DPI with a 200 DPI fallback; centre cover-crop with zoom; optional cut lines; PDF creation with dynamic `pdf-lib`.
- `lib/utils/passportSheet.test.ts`: 10 tests for paper/photo combinations, capacity, bounds, copy caps and centred partial rows. Suite is now 58 tests in 8 files.
- `lib/utils/printSheet.ts`: added generic `printSheetMm`; the CNIC `printSheet` wrapper keeps the same behavior.
- `components/PassportPhotoTool.tsx`: one-photo upload, photo size/preset/custom, paper, auto or chosen copies, gap, margin, zoom, cut lines, live 150 DPI preview, Print / PDF / PNG exports, fallback note.
- `components/PassportPhotoContent.tsx`: sizes, paper/copies, print scale, 300/200 DPI and explicit limits.
- `app/passport-photo-maker/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, related links from the resizer and CNIC tools, home Print sheets group/popular task, nav/footer and sitemap.
- Docs: this entry, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 8 files, 58 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 17 pages including `/passport-photo-maker`.
- `npm run dev` — PASS. All tools, landing pages, legal pages, sitemap and health returned 200. `/passport-photo-maker` had one H1, expected title, three JSON-LD types, limits and related tools. Desktop short nav and mobile full nav both list the new tool; home Print sheets shows CNIC and passport. No `class="dark"`, no dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served the new page and all existing routes with 200; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (photo upload, all paper sizes, auto/custom copies, gap/margin, cut lines, print dialog, PDF/PNG downloads, 300/200 DPI fallback, phone/desktop) — NOT RUN. No browser or printer is installed.
- Real print measurement with a ruler — NOT RUN. No printer is available; this remains a release check.
- Lighthouse — NOT RUN.

Not tested:
- Actual printed photo size, canvas memory on a low-end phone, and viewer behaviour were not exercised.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `d737f87` — `feat: add passport photo sheet maker`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/24.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Owner must print one sheet at 100% and measure a photo before promoting the size claim.
- I-35: add drag/touch repositioning beyond the centre crop and zoom.

---

## 2026-10-31 — Split PDF

Status: TESTED
Branch: `feature/split-pdf`

Goal:
- Add `/split-pdf` to extract selected pages into one PDF or split every N pages into separate files.
- Add a tested `parsePageRanges` parser and reuse the PDF inspection helpers.

Plan:
- Add `PdfSplitResult` and pure `parsePageRanges`; test spaces, reversed ranges, out-of-range, duplicates and invalid input.
- Extend `lib/utils/pdfTools.ts` with protected-file loading, page extraction and every-N splitting, all behind the dynamic `pdf-lib` import.
- Add `components/SplitPdfTool.tsx`: one PDF, page count, extract ranges, every-N mode, result downloads (no ZIP).
- Add `app/split-pdf/page.tsx` with metadata, canonical, JSON-LD and shared `ToolPage`.
- Register the tool, link merge <-> split <-> image-to-PDF, update home/nav/sitemap and shorten desktop nav labels for the six-tool list.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`.

Risks:
- Ambiguous or unsafe ranges must produce clear errors and no partial file.
- Encrypted PDFs must be skipped, not cracked.
- Many output files without ZIP need individual download buttons and an honest note.

What changed:
- `lib/types.ts`: added `PdfSplitResult`.
- `lib/utils/pdfTools.ts`: added pure `parsePageRanges`, shared protected-file loading, `extractPdfPages` and `splitPdfEveryN`. All PDF work stays behind the dynamic `pdf-lib` import.
- `lib/utils/pdfTools.test.ts`: added range parser tests (spaces, duplicates, reversed, out-of-range, malformed) and real extraction/splitting tests with generated PDFs, including page order. Suite is now 48 tests in 7 files.
- `components/SplitPdfTool.tsx`: one-PDF input, page count, extract mode with live range validation, every-N mode with output count, per-file result downloads, no ZIP. Protected and broken files are skipped with a message.
- `components/SplitPdfContent.tsx`: mode comparison, range syntax, protected files and explicit limits.
- `app/split-pdf/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, related links merge <-> split <-> image-to-PDF, home PDF group and popular task, sitemap.
- `components/Header.tsx`: desktop nav uses compact short names and the mobile menu uses full tool names so six tools fit without crowding.
- Docs: this entry, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 7 files, 48 tests, including real pdf-lib extract/split output checked with `PDFDocument.load`.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 16 pages including `/split-pdf`.
- `npm run dev` — PASS. All six tools, three landing pages, `/privacy`, `/terms`, `/sitemap.xml` and `/api/health` returned 200. `/split-pdf` had one H1, expected title, three JSON-LD types, limits and related tools. Desktop nav used short labels; mobile nav kept full names. Home shows all three PDF tools; the sitemap lists `/split-pdf`. No `class="dark"`, no dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served `/split-pdf` and all existing routes with 200; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (extract ranges, every-N split, multiple downloads, protected/broken PDFs, large PDF, phone/desktop viewers, no upload in DevTools) — NOT RUN. No browser or device is installed.
- Lighthouse — NOT RUN.

Not tested:
- Real protected-PDF handling and multi-file download ergonomics were not exercised in a browser. Encrypted behavior is implemented but not automated-tested.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `59f320b` — `feat: add split pdf tool`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/23.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Page thumbnails for merge/split wait on the unapproved `pdfjs-dist` (D-5).
- I-34 remains open for avoiding double JPEG encoding in image-to-PDF.

---

## 2026-10-31 — Merge PDF

Status: TESTED
Branch: `feature/merge-pdf`

Goal:
- Add `/merge-pdf`, a browser-only tool that joins several PDFs in the chosen order.
- Reuse the approved `pdf-lib` dependency (dynamic import only).

Plan:
- Add merge/inspect types and `lib/utils/pdfTools.ts` with page-count inspection, protected-file detection and ordered merging.
- Add unit/integration tests with generated PDFs: page counts, order, broken input.
- Add `components/MergePdfTool.tsx`: multi-file add, page count/size display, up/down reorder, remove, clear, progress, download.
- Add `app/merge-pdf/page.tsx` with metadata, canonical, JSON-LD and shared `ToolPage`; write honest limits (no password removal, no thumbnails, no compression).
- Register the tool, add nav/home/sitemap links and cross-links with image-to-PDF.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`.

Risks:
- Encrypted PDFs must be skipped with a clear message, never cracked.
- Large PDFs can use a lot of memory; process one at a time and show progress.
- pdf-lib must stay behind a dynamic import.

What changed:
- `lib/types.ts`: added `PdfFileInfo` and `PdfMergeResult`.
- `lib/utils/pdfTools.ts`: `inspectPdfFile` reads page counts and detects encrypted PDFs; `mergePdfFiles` loads each file, copies pages in order, updates progress and saves one PDF. `pdf-lib` stays behind `await import('pdf-lib')`.
- `lib/utils/pdfTools.test.ts`: integration tests with generated PDFs for page count, merge order and page dimensions, progress, broken input and empty input. Suite is now 39 tests in 7 files.
- `components/MergePdfTool.tsx`: add multiple PDFs, show page count and size, reorder with up/down, remove, clear, merge progress and result download. Protected and broken files are skipped with a message; no thumbnail UI.
- `components/MergePdfContent.tsx`: order, protected files, large-file memory and explicit limits.
- `app/merge-pdf/page.tsx`: Server Component with metadata, canonical, JSON-LD and shared `ToolPage`.
- Registry, nav/footer, home PDF group and popular task, sitemap, and cross-links with image-to-PDF.
- Docs: this entry, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 7 files, 39 tests, including real pdf-lib merge output inspected with `PDFDocument.load`.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 15 pages including `/merge-pdf`.
- `npm run dev` — PASS. `/`, `/image-compressor`, `/photo-signature-resizer`, `/jpg-to-pdf`, `/merge-pdf`, `/cnic-photocopy`, `/compress-image-to-20kb`, `/sitemap.xml`, `/api/health` all 200. `/merge-pdf` had one H1, expected title, three JSON-LD types, limits and related tools. No `class="dark"`; no dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served `/merge-pdf` and all existing routes with 200; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (adding multiple PDFs, reorder, protected/broken files, 50 MB PDF, merged output in phone/desktop viewers, no upload in DevTools) — NOT RUN. No browser or device is installed.
- Lighthouse — NOT RUN.

Not tested:
- Real protected-PDF detection, large-file memory and viewer compatibility were not exercised in a browser. Encrypted behavior is implemented but not covered by an automated test.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `fccec86` — `feat: add merge pdf tool`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/22.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Next: `feature/split-pdf`; add page thumbnails later when `pdfjs-dist` is approved.

---

## 2026-10-31 — Image to PDF

Status: TESTED
Branch: `feature/image-to-pdf`

Goal:
- Add `/jpg-to-pdf`, a browser-only tool that combines JPG, PNG and WebP images into one PDF with page, margin and quality controls.
- Use the approved `pdf-lib` dependency (D-2/D-3), loaded only on this page.

Plan:
- Install `pdf-lib`; keep it behind a dynamic `import()` in the engine.
- Add types, pure page/placement math and unit tests.
- Add `lib/utils/imagesToPdf.ts`: image preparation, 4000 px downscale, rotation, page layout and PDF assembly.
- Add `components/ImagesToPdfTool.tsx`: multi-image list, drag/up/down reorder, rotate, remove, page size/orientation/margin/quality, progress, download.
- Add `app/jpg-to-pdf/page.tsx` with metadata, canonical, JSON-LD and shared `ToolPage`; write honest limits.
- Register the tool, add home/nav/sitemap links and cross-links with the image compressor and resizer.
- Checks: `test`, `typecheck`, `build`, `dev`, `preview`, `git diff --check`; check bundle size and dynamic import.

Risks:
- Large photos can exhaust memory; process one at a time and cap the long side at 4000 px.
- `pdf-lib` must not enter the shared layout bundle.
- Phone photo orientation and transparency need clear handling; rotate only when the user asks.
- A PDF built from images is not searchable; say so.

What changed:
- `package.json` / `package-lock.json`: added `pdf-lib@1.17.1` (MIT, approved D-2/D-3).
- `lib/types.ts`: added PDF page size, orientation, margin, quality, rotation, input and result types.
- `lib/utils/imagesToPdf.ts`: pure page-size, orientation, placement, rotation, downscale and quality helpers; image preparation through Canvas; sequential PDF assembly. `pdf-lib` is loaded with `await import('pdf-lib')` inside `buildImagesPdf`, so it is not in the shared layout. Images are re-encoded as JPEG at 0.95/0.85/0.6, capped at 4000 px, and rotated through the Canvas before embedding.
- `lib/utils/imagesToPdf.test.ts`: 9 tests for page sizes, orientation, placement, margins, downscale, rotation and quality mapping. Suite is now 33 tests in 6 files.
- `components/ImagesToPdfTool.tsx`: multi-image list with desktop drag reorder plus up/down buttons, rotate, remove, clear all, page size (A4/Letter/Legal/fit), auto/portrait/landscape, none/small/normal margins, Original/High/Small quality, per-image progress, result page count and size, download. Object URLs are created through `objectUrls.ts` and revoked on remove, clear and unmount.
- `components/ImagesToPdfContent.tsx`: format, page setup, quality/file size and explicit limits (no OCR/searchable text, no passwords, no HEIC, no PDF compression, white transparency).
- `app/jpg-to-pdf/page.tsx`: Server Component with metadata, canonical and `WebApplication` + `FAQPage` + `BreadcrumbList` JSON-LD using the shared `ToolPage`.
- Registry entry, related links from the image compressor and resizer, home PDF category/card, home popular task, nav/footer and sitemap.
- Docs: this entry, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 6 files, 33 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 14 pages including `/jpg-to-pdf`.
- Bundle check — PASS. `pdf-lib` is split into a 420 KB on-demand chunk referenced only from the `/jpg-to-pdf` page and its 21 KB loader chunk; it is not in the root main files or the home page. The library is fetched only when `Create PDF` runs.
- `npm run dev` — PASS. `/`, `/image-compressor`, `/photo-signature-resizer`, `/cnic-photocopy`, `/jpg-to-pdf`, `/compress-image-to-20kb`, `/sitemap.xml` and `/api/health` returned 200; `/image-opt` 301. `/jpg-to-pdf` had one H1, the expected title/canonical, all three JSON-LD types, the limits section and related tools. Nothing showed `class="dark"`. No dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served the new page and all existing routes with 200; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (adding several images, drag/up/down reorder, rotate, page sizes, margins, quality, generated PDF in phone/desktop viewers, 20 photos, 12 MP photo, transparent PNG, HEIC error, no upload in DevTools) — NOT RUN. No browser or device is installed.
- Lighthouse — NOT RUN.

Not tested:
- Real PDF output, file size, viewer compatibility, memory with 20 photos and rotation/transparency were not exercised in a browser.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `e56d8f9` — `feat: add image to pdf tool`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/21.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- I-34: optionally embed original JPEG/PNG bytes when no rotation/downscale is needed, after handling EXIF orientation.
- Next: Phase 3 merge PDF, then split PDF.

---

## 2026-10-31 — Compress-to-20/50/100KB landing pages

Status: TESTED
Branch: `feature/size-landing-pages`

Goal:
- Add three focused pages for the biggest size-related searches, using the existing image engine with a preset target.
- Keep `/image-compressor` unchanged and give each landing page unique copy and FAQ.

Plan:
- Add a registry `kind` field (`tool` or `landing`) so the three pages appear in the sitemap and internal links but do not crowd the header/footer/home tool cards.
- Let `ImageOptTool` accept `initialTargetKB`; reset uses the page target.
- Add `/compress-image-to-20kb`, `/compress-image-to-50kb` and `/compress-image-to-100kb` with unique sections and FAQ, using the shared `ToolPage` and a shared JSON-LD helper.
- Link the three pages from the image compressor, the resizer and the home popular tasks.
- Checks: `test`, `typecheck`, `build`, `dev` routes, `preview` (three new routes), `git diff --check`.

Risks:
- Thin duplicate pages: each page needs genuinely different copy, not just a changed number.
- Registry landing entries could leak into the header/home; filter by `kind`.
- Starting the shared image tool at a page target must not change `/image-compressor`.

What changed:
- `lib/types.ts` / `lib/data/tools.ts`: registry entries now have `kind: 'tool' | 'landing'`. `getNavTools()` keeps landing pages out of the header, footer and home cards; `getLiveTools()` still feeds the sitemap.
- Added three live landing entries with unique titles, descriptions, intros, how-to steps and four FAQs each.
- `components/ImageOptTool.tsx`: added `initialTargetKB` and `embedded`. The landing pages start at 20/50/100 KB; `embedded` hides the tool's own H1 and ad so `ToolPage` supplies the single H1 and one ad. `/image-compressor` is unchanged.
- Added `/compress-image-to-20kb`, `/compress-image-to-50kb` and `/compress-image-to-100kb` as explicit Server Component pages using `SizeLandingPageView`, `ToolPage`, `ImageOptTool` and `SizeLandingContent`.
- `lib/data/sizeLandingPages.ts`: unique sections for each size (when to use it, keeping quality, troubleshooting, checking the result), not duplicated copy with a changed number.
- `components/SizeLandingLinks.tsx`: cross-links all three targets; added to the image compressor and the photo resizer. Home popular tasks now point to the landing pages.
- Extracted `buildToolSchema` and `buildToolMetadata`; the resizer page uses them too.
- Docs: this entry, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 5 files, 24 tests, including registry tests that keep landing pages out of the nav and in the sitemap set.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); all three landing routes generated as static pages (13 pages total).
- `npm run dev` — PASS. `/`, `/image-compressor`, `/photo-signature-resizer`, `/cnic-photocopy`, `/compress-image-to-20kb`, `/compress-image-to-50kb`, `/compress-image-to-100kb`, `/sitemap.xml` all 200; unknown size 404. Each landing page had one H1, the expected title and target input value, and the three JSON-LD types. Header and footer contained only the three real tools. The sitemap lists all three landing pages; the home, image compressor and resizer link to them; no `class="dark"`. No dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served all pages and the three landing routes with 200; unknown size 404; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (landing tool flow, downloads, ads, 375 px/1280 px) and Lighthouse — NOT RUN. No browser is installed.

Not tested:
- The landing pages reuse the already-built image engine; real compression output was not exercised in a browser.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `8653c10` — `feat: add size landing pages`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/20.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Next: Phase 2 image-to-PDF with `pdf-lib` (approved D-2/D-3).

---

## 2026-10-31 — Photo and signature resizer

Status: TESTED
Branch: `feature/photo-signature-resizer`

Goal:
- Add `/photo-signature-resizer`, a browser-only tool that outputs an image at exact pixels (or mm/cm/inch at a chosen DPI) and a target KB range.
- Reuse the extracted canvas encoder and the shared tool layout, helpers and registry.

Plan:
- Add `PhotoResizeSettings`, presets and result types; presets live in `lib/data/photoResizer.ts` with "common size, check your portal" wording and no portal-specific claims.
- Add `lib/utils/photoResizer.ts`: unit conversion, output size, crop math, label strip, canvas drawing and target-size encoding. Pure functions first, Canvas separate.
- Add unit tests for conversion, crop math, target states and label-strip sizing.
- Add `components/PhotoResizeTool.tsx` (`'use client'`) with drag/zoom crop, presets/custom units, min/max KB, JPEG/PNG/WebP, Fill/Fit/Stretch, name/date strip and download.
- Add `app/photo-signature-resizer/page.tsx` using `ToolPage`, metadata, canonical, JSON-LD and the registry FAQ/how-to.
- Add the registry entry; update the home copy that currently says "two tools", plus related links from the existing tools.
- Checks: `npm run test`, `typecheck`, `build`, `dev` routes, `preview` (new route), `git diff --check`; browser checks if available.

Risks:
- Large phone photos can exceed canvas limits; cap output at 6000 px and show a clear message.
- Encoding on every drag would stutter; draw a scaled preview immediately and debounce the final encode.
- Canvas does not write DPI metadata; the page must say pixels are what uploads check.
- EXIF orientation is handled by browser image decoding; test with a rotated photo when possible.

What changed:
- `lib/types.ts`: added `PhotoResizeSettings`, `PhotoResizeResult`, preset/unit/fit/format types.
- `lib/data/photoResizer.ts`: five generic presets (35 x 45 mm, 2 x 2 inch, 300 x 400 px, signature 200 x 230 px, CNIC-style 30 x 40 mm) labelled as common sizes, plus defaults and unit labels. No portal-specific claims.
- `lib/utils/photoResizer.ts`: pure unit conversion, output size, crop math, label-strip math, target evaluation and output validation; Canvas drawing and the JPEG/WebP binary-search encoder. The encoder keeps the requested pixel size, reports an impossible KB target, never pads, and caps output at 6000 px.
- `lib/utils/photoResizer.test.ts`: 13 pure tests; total suite is now 21 tests in 4 files.
- `components/PhotoResizeTool.tsx`: single `'use client'` tool. Drag/zoom crop preview, presets and custom mm/cm/inch/px at 72–600 DPI, max/min KB, JPG/PNG/WebP, Fill/Fit/Stretch, optional name/date strip with height and text-size controls, debounced encode, result status and download. Uses `FileDropzone` and `ResultActions`. The decoded preview URL is released by `loadImageFile`.
- `components/PhotoResizeContent.tsx`: pixel-size table prose, KB behaviour, signature tips and an explicit "what this tool cannot do" list.
- `app/photo-signature-resizer/page.tsx`: Server Component with title, description, canonical, Open Graph, `WebApplication` + `FAQPage` + `BreadcrumbList` JSON-LD and the shared `ToolPage` layout.
- `lib/data/tools.ts`: live registry entry plus related ids from the Image and CNIC tools back to the resizer.
- Home metadata and copy now say three tools; home popular tasks link to the resizer; footer reads images, photos and CNIC copies.
- Docs: this entry, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Tests run:
- `npm run test` — PASS. 4 files, 21 tests (conversion, crop math, label strip, target states, validation, plus the earlier helpers).
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); 10 pages generated including `/photo-signature-resizer`.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/photo-signature-resizer` 200, `/privacy` 200, `/terms` 200, `/api/health` 200, `/sitemap.xml` 200, unknown route 404; old slugs 301. The new page had one `<h1>`, the expected title/canonical, `WebApplication`, `FAQPage` and `BreadcrumbList` JSON-LD, the limits section, registry-driven related tools, and no `class="dark"`. Home shows three tool cards; sitemap lists the new route. No dev-log errors.
- `npm run preview` — PASS. OpenNext + Wrangler served `/`, `/photo-signature-resizer`, `/image-compressor`, `/cnic-photocopy`, `/sitemap.xml` and `/api/health` with 200; old slugs 301 and resolved to 200; unknown route 404; no build or server errors.
- `git diff --check` — PASS.
- Manual browser checks (375 px and 1280 px, drag crop, presets, units, min/max KB, formats, label strip, download, touch, rotated EXIF photo, 4000 px phone photo) — NOT RUN. No browser is installed.
- DevTools network upload check, console check, Lighthouse and a real-device memory test — NOT RUN. No browser or device is available.

Not tested:
- Real encoded bytes, visual crop accuracy, label text fit, touch drag, EXIF-rotated photos and large-image memory use were not exercised in a browser.
- Search Console indexing and production deployment (deferred).

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `044d223` — `feat: add photo and signature resizer`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/19.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- I-32: add keyboard panning for the crop preview.
- I-33: optionally write JFIF DPI density for JPEG after testing.
- Next: Phase 1b (20/50/100 KB landing pages), then image-to-PDF.

---

## 2026-10-31 — Add Vitest for pure functions

Status: TESTED
Branch: `chore/add-vitest`

Goal:
- Add the approved test framework (`TOOLS_PLAN.md` D-1) for pure functions, without shipping test code or changing runtime behaviour.

Plan:
- Install `vitest` as a dev dependency and add `npm run test`.
- Add `vitest.config.mts` with the `@` alias and a `lib/**/*.test.ts` include.
- Add initial tests for the extracted pure helpers and the filename/byte formatting helpers.
- Update `AGENTS.md`, `CLAUDE.md`, `README.md`, `IMPROVE.md` and this log.
- Run `test`, `typecheck`, `build`, the dev route check and `git diff --check`.

Risks:
- A test config that is loaded by the Next build could break production.
- Tests that import browser-only modules would fail in Node.

What changed:
- `package.json` / `package-lock.json`: added `vitest@5.0.5` (dev only) and `"test": "vitest run"`.
- `vitest.config.mts`: `@` alias to the project root and `include: ['lib/**/*.test.ts']`. The `.mts` extension avoids the Vite CommonJS config warning.
- Tests: `lib/utils/format.test.ts` (bytes and filenames), `lib/utils/canvasEncode.test.ts` (`estimateDataUrlSize`), `lib/utils/imageFilters.test.ts` (`clamp255`, `computeOtsuThreshold`). 3 files, 8 tests.
- Docs: AGENTS testing rules and checklists, CLAUDE commands, README scripts/stack/structure, IMPROVE I-29 moved to Done.

Tests run:
- `npm run test` — PASS. Vitest 5.0.5, 3 files, 8 tests.
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack), all 8 routes generated, TypeScript passed.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/api/health` 200; no errors in the dev log.
- `git diff --check` — PASS.
- `npm run preview` — NOT RUN. Vitest is a dev dependency and is not part of the Worker bundle; no config, routing or runtime dependency changed.
- Manual browser checks and Lighthouse — NOT RUN. No browser is installed.

Not tested:
- Canvas, print and PDF behaviour remain manual.
- `npm audit`: the install reported 5 advisories (1 moderate, 4 high) in the dependency tree; no audit fix was applied.

Docs updated:
- `WORKLOG.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `IMPROVE.md`.

Commit/PR:
- Commit: `f2543b0` — `chore: add vitest for pure functions`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/18.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Review the reported advisories before the final deploy.
- Next: `feature/photo-signature-resizer`.

---

## 2026-10-31 — Extract print and PDF helpers (refactor 3 of 3)

Status: TESTED
Branch: `refactor/extract-print-pdf`

Goal:
- Move `PAPER_SIZE_MM`, `loadJsPdfLibrary` and `canvasToJpegDataUrl` out of `CnicOptTool.tsx` into `lib/utils/pdfExport.ts`, and the print-window code into `lib/utils/printSheet.ts`, without changing print or PDF output.

Plan:
- Add `pdfExport.ts` with the paper sizes, the jsPDF CDN loader and the JPEG conversion.
- Add `printSheet.ts` with the popup/write/image-wait/print/close sequence, returning `false` when the popup is blocked.
- Import the helpers in `CnicOptTool.tsx` and delete the local copies; keep the same message, title, A4/Letter/Legal/3R dimensions and Pakistani-grid two-page behavior.
- Run `typecheck`, `build`, the dev route check and a line-level comparison.

Risks:
- The jQuery-free print ready loop, page count and `@page` CSS must stay identical.
- The jsPDF version, CDN URL, JPEG quality and `FAST` compression must not change.

What changed:
- Added `lib/utils/pdfExport.ts` with `PAPER_SIZE_MM`, `loadJsPdfLibrary` and `canvasToJpegDataUrl` copied from `CnicOptTool.tsx`.
- Added `lib/utils/printSheet.ts` with the popup, HTML, image-ready wait, print and close sequence. It returns `false` when the popup is blocked and accepts an optional print title.
- `CnicOptTool.tsx` imports the helpers and no longer defines the paper sizes, jsPDF loader, JPEG conversion or print-window code. The blocked-popup message is unchanged.
- No UI copy, routing or dependency changes; the jsPDF CDN URL/version, JPEG quality and `FAST` compression are unchanged.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack), all 8 routes generated, TypeScript passed.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/api/health` 200; no errors in the dev log.
- `git diff --check` — PASS.
- Print/PDF output comparison — code-level only. The moved blocks are identical; no browser or printer was available.
- Manual print/PDF check and Lighthouse — NOT RUN. No browser is installed.

Not tested:
- A real print window, PDF download and printed sheet size were not exercised.
- `npm run preview` — NOT RUN. No routing, config, dependency or asset change.

Docs updated:
- `WORKLOG.md`.

Commit/PR:
- Commit: `e9b2358` — `refactor: extract print and PDF helpers`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/17.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Next: `chore/add-vitest`, then the photo/signature resizer.

---

## 2026-10-31 — Extract image filters (refactor 2 of 3)

Status: TESTED
Branch: `refactor/extract-image-filters`

Goal:
- Move `applyImageFilters`, `computeOtsuThreshold`, `applyUnsharpMask` and `clamp255` out of `cnicOptimizer.ts` into `lib/utils/imageFilters.ts` without changing filter output.

Plan:
- Add `lib/utils/imageFilters.ts` with the existing function bodies copied verbatim.
- Use a narrow `ImageFilterOptions` type (`filter`, `brightness`, `contrast`, `sharpness`) so the module is reusable; `CnicPrintOptions` stays structurally compatible.
- Import `applyImageFilters` in `cnicOptimizer.ts` and delete the private copies.
- Run `typecheck`, `build`, the dev route check and a line-level comparison.

Risks:
- The Otsu threshold, sigmoid softness, grayscale stretch and unsharp-mask kernel must not change.
- The `original` early return and the `sharpness > 0` guard must stay.

What changed:
- Added `lib/utils/imageFilters.ts` with the exact `clamp255`, `computeOtsuThreshold`, `applyImageFilters` and `applyUnsharpMask` bodies from `cnicOptimizer.ts`.
- Added an `ImageFilterOptions` type (`filter`, `brightness`, `contrast`, `sharpness`); `CnicPrintOptions` remains structurally compatible, so the CNIC call site is unchanged.
- `cnicOptimizer.ts` imports `applyImageFilters` and no longer defines the four private helpers.
- No UI, copy, routing or dependency changes.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack), all 8 routes generated, TypeScript passed.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/api/health` 200; no errors in the dev log.
- `git diff --check` — PASS.
- Filter-output comparison — code-level only. The moved function bodies are identical; no browser or Canvas run was available.
- Manual browser checks and Lighthouse — NOT RUN. No browser is installed.

Not tested:
- Real filter output and print/PDF results were not compared in a browser.
- `npm run preview` — NOT RUN. No routing, config, dependency or asset change.

Docs updated:
- `WORKLOG.md`.

Commit/PR:
- Commit: `ed692e8` — `refactor: extract image filter helpers`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/16.

Follow-ups:
- Production deploy remains deferred until all new tools are built.
- Next refactor: `refactor/extract-print-pdf`.

---

## 2026-10-31 — Extract canvas encoding (refactor 1 of 3)

Status: TESTED
Branch: `refactor/extract-canvas-encode`

Goal:
- Move `estimateDataUrlSize` and `tuneToTarget` out of `imageOptimizer.ts` into `lib/utils/canvasEncode.ts` without changing image output.

Plan:
- Add `lib/utils/canvasEncode.ts` with the existing functions copied verbatim and an exported `TuneResult` type.
- Import the functions in `imageOptimizer.ts` and delete the private copies.
- Compare the extracted code line by line, then run `typecheck`, `build` and the dev route check.
- Docs: this entry; note that the Image and CNIC tools are unchanged.

Risks:
- A changed rounding or loop bound could change the encoded quality or target-size result.
- The `overTarget` fallback at quality 0.05 must stay exactly the same.

What changed:
- Added `lib/utils/canvasEncode.ts` with the exact `estimateDataUrlSize` and `tuneToTarget` bodies from `imageOptimizer.ts`, plus the exported `TuneResult` type.
- `imageOptimizer.ts` imports both helpers and no longer defines private copies. No loop bound, rounding, quality floor or fallback changed.
- No UI, copy, routing or dependency changes.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack), all 8 routes generated, TypeScript passed.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/api/health` 200; no errors in the dev log.
- `git diff --check` — PASS.
- Output comparison with the pre-refactor code — code-level only. The moved function bodies are identical; no browser or Canvas run was available.
- Manual browser checks and Lighthouse — NOT RUN. No browser is installed.

Not tested:
- Real encoded sizes and visual output were not compared in a browser.
- `npm run preview` — NOT RUN. No routing, config, dependency or asset change.

Docs updated:
- `WORKLOG.md`.

Commit/PR:
- Commit: `8c05c97` — `refactor: extract canvas encoding helpers`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/15.

Follow-ups:
- Production deploy is intentionally deferred until all new tools are built (owner decision on 2026-10-31).
- Next refactor: `refactor/extract-image-filters`.

---

## 2026-10-30 — Tools foundation (registry, shared parts, object URLs)

Status: MERGED (production deploy pending)
Branch: `feature/tools-foundation`

Goal:
- Build the shared foundation in `TOOLS_PLAN.md` Phase 0 so the new tools reuse one registry, one set of UI parts and one set of helpers.
- Fix the object-URL leak (`IMPROVE.md` I-09) before new tools copy it.
- Keep the Image and CNIC tools visually and behaviourally unchanged.

Plan:
- Add `lib/data/tools.ts` with the two live tools and helpers; add tool types to `lib/types.ts`.
- Add shared helpers: `objectUrls.ts`, `loadImage.ts`, `download.ts`, `format.ts`.
- Add shared components in `components/tool/`: `ToolHero`, `FileDropzone`, `HowToSteps`, `ToolFaq`, `RelatedTools`, `ResultActions`, `ToolPage`, `ToolIcon`.
- Render header, footer, home hub and sitemap from the registry.
- Use `RelatedTools` on both existing tool pages; leave the tool components untouched.
- Revoke the original preview object URLs created by `imageOptimizer.ts` and `cnicOptimizer.ts`; track them in `ImageOptTool`.
- Checks: `typecheck`, `build`, `dev` route checks, `preview` (navigation and rendering changed), manual browser checks if available.

Risks:
- Registry-driven nav could change active-link behaviour; keep the existing active logic.
- Shared `RelatedTools` adds content to both pages; keep it below the existing content so the tool flow is unchanged.
- The preview object URL is used by the comparison slider; revoke only on reset/unmount, never while an item is displayed.

What changed:
- `lib/types.ts`: added the tool registry types (`ToolEntry`, `ToolCategory`, `ToolStatus`, `ToolIconName`, how-to and FAQ item types).
- `lib/data/tools.ts`: new registry for the two live tools with metadata, intro, how-to steps, FAQ references, related ids, keywords, features, action label, version and status. Helpers: `toolHref`, `getToolById`, `getToolBySlug`, `getLiveTools`, `getLiveToolCategories`, `getRelatedTools`.
- `components/tool/`: new `ToolIcon`, `ToolHero`, `HowToSteps`, `ToolFaq`, `RelatedTools`, `FileDropzone`, `ResultActions` and `ToolPage`. `FileDropzone` supports click, drag/drop and paste with type/size validation and error text; `ToolPage` uses one responsive ad unit to keep the one-ad-per-page rule.
- `Header.tsx`, `Footer.tsx`, `HomeHub.tsx` and `app/sitemap.ts` now read the live tools from the registry. The home hub groups cards under "Photos" and "Print sheets".
- Both existing tool pages render `RelatedTools` below their content.
- `lib/utils/objectUrls.ts`: create/revoke helpers. `lib/hooks/useObjectUrl.ts`: preview URL lifecycle hook.
- I-09 fix: `imageOptimizer.ts` revokes its URL on decode/processing failure; `ImageOptTool` tracks successful original preview URLs and revokes them on reset and unmount; `cnicOptimizer.loadImage` revokes its URL after decode; `CnicOptTool` uses `useObjectUrl` instead of creating URLs in `useMemo`.
- New helpers `loadImage.ts`, `download.ts` and `format.ts` are ready for the new tools; nothing imports them yet.
- Docs: this entry, `IMPROVE.md` (I-09 moved to Done, new I-31), `README.md` structure, `CLAUDE.md` notes and the new `AGENTS.md` tool checklist.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack), all 8 routes generated, TypeScript passed.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/privacy` 200, `/terms` 200, `/api/health` 200, `/sitemap.xml` 200, `/missing-route` 404; `/image-opt` and `/cnic-opt` returned 301. No server errors in the dev log. Each of `/`, `/image-compressor` and `/cnic-photocopy` had exactly one `<h1>`; no `class="dark"` appeared; the home page contained "Photos" and "Print sheets"; both tool pages contained "Related tools" and the other tool link.
- `npm run preview` — PASS on retry. The first attempt failed while Next fetched Google Fonts ("Failed to fetch Space Grotesk from Google Fonts"); a second run built and served normally. Final run: `/`, `/image-compressor`, `/cnic-photocopy`, `/privacy`, `/terms`, `/api/health` and `/sitemap.xml` 200; `/image-opt` and `/cnic-opt` 301 and resolved to 200 when followed; unknown route 404. The sitemap contains the two registry tools and the legal pages.
- `git diff --check` — PASS after restoring the generated tracked `.open-next` changes from the preview build. The `.open-next/` and `.wrangler/` output remains untracked and is not part of this change.
- Manual browser checks (375 px, 1280 px, tool flows, compare slider, print/PDF/PNG, ads, keyboard) — NOT RUN. No browser is installed.
- Object URL runtime check in DevTools — NOT RUN. The fix was verified by code inspection only.
- Lighthouse — NOT RUN. Chrome/Lighthouse are not installed.

Not tested:
- Visual layout, tap targets, ads and the two tool flows in a real browser.
- Real memory behaviour after many large images.
- Client bundle size: Next.js 16 did not print per-route sizes in this build.
- Production after merge: the live site still served the pre-Phase-0 HTML at 2026-10-31 04:00 UTC (`Two tools, one page`, no related-tools section). `wrangler deployments list` showed the newest deployment created 2026-10-30T04:46:56Z, before this merge. Workers Builds did not publish a new version within about five minutes. The dashboard build was not inspected and `npm run deploy` was not run.

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `f9dc503` — `feat: add tools foundation and fix object URLs`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/13 (merged, merge commit `c9ee4e0`).

Follow-ups:
- Approve and run the three behaviour-neutral engine extractions next.
- Add Vitest (`chore/add-vitest`), then the photo/signature resizer.
- I-31: if the client bundle grows, split nav metadata from the registry content.
- I-08 remains open: confirm Workers Builds in the Cloudflare dashboard or have the owner run the production deploy, then re-check the live HTML and record it here.
- `npm run preview` depends on fetching Google Fonts; a network failure can make the first attempt fail even though the build is valid.

---

## 2026-10-30 — Add the new-tools plan and record decisions

Status: MERGED
Branch: `docs/add-tools-plan`

Goal:
- Commit `TOOLS_PLAN.md`, the phased plan for growing Zaibi Tools from two tools to a small suite, and record the owner's decisions before any code starts.

Plan:
- Add `TOOLS_PLAN.md` with the phases, shared foundation, SEO rules, dependencies and risks.
- Correct the backlog references to `IMPROVE.md` (object-URL leak is I-09; test suite is I-29).
- Record Asad's answers in section 19 and the dependency table.
- Docs-only change: run `git diff --check`; no `typecheck`, `build`, `preview` or dev-server check.

What changed:
- Added `TOOLS_PLAN.md`.
- Decisions recorded: build Phase 0 before Phase 1; `pdf-lib` for all PDF work; Vitest approved; no ZIP downloads; no `tool_used` GA event; redesign prerequisite confirmed merged.
- Refactors of the existing Image and CNIC engines are still unapproved; each extraction needs its own approval before work starts.
- `IMPROVE.md` I-29 now records that Vitest is approved and pending implementation in Phase 0.

Tests run:
- `npm run dev` — NOT RUN. Docs-only change.
- `npm run typecheck` — NOT RUN. Docs-only change.
- `npm run build` — NOT RUN. Docs-only change.
- `npm run preview` — NOT RUN. Docs-only change.
- Manual checklist — NOT RUN. No UI change.
- `git diff --check` — PASS.

Not tested:
- Every new tool in the plan is unbuilt, so no tool checks exist yet.

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `TOOLS_PLAN.md`.

Commit/PR:
- Commit: `26c79cd` — `docs: add new tools plan and record decisions`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/12 (merged).
- Merge commit: `6240eca`.
- Production: docs-only change. `zaibitools.com` `/`, `/api/health` and `/sitemap.xml` returned 200 on 2026-10-31 03:54 UTC. The Cloudflare Workers Build itself was not inspected.

Follow-ups:
- Phase 0 is in progress in `feature/tools-foundation` (PR #13).
- The three engine extractions need separate approval and behaviour-neutral PRs.
- `pdf-lib` (D-2) and Vitest (D-1) are approved but not installed yet.
- `pdfjs-dist` (D-5) is still unapproved.
- I-08 (verify Workers Builds in the Cloudflare dashboard) remains open.

---

## 2026-10-29 — Upgrade to Next.js 16 (deploy blocker I-30)

Status: DEPLOYED
Branch: `chore/upgrade-nextjs-16`

Goal:
- Fix I-30: OpenNext rejects Next.js 15.5.25 because Next 15 left the two-year support window on 2026-10-21.
- Restore the normal `npm run preview` and deploy path without the `--dangerouslyUseUnsupportedNextVersion` escape flag.

Plan:
- Upgrade `next` to 16.4.3, `@opennextjs/cloudflare` to 1.20.14 (supports Next >=16.4.1), and `wrangler` to 4.148.0 (OpenNext peer requirement).
- Run `npm install`, then `typecheck`, `build`, `dev` route checks, and `npm run preview`.
- Fix any Next 16 breaking changes.
- Update `README.md`, `CLAUDE.md`, `AGENTS.md` and `IMPROVE.md` with the new versions and close I-30.

What changed:
- `next` `^15.3.3` → `^16.4.3` (installed 16.4.3); React resolved to 19.2.8.
- `@opennextjs/cloudflare` `^1.20.6` → `^1.20.14`, which supports Next `>=16.4.1`.
- `wrangler` `^4.130.0` → `^4.148.0` (installed 4.155.0), required by the OpenNext peer range.
- `tsconfig.json`: Next 16 set `jsx` to `react-jsx` and added `.next/dev/types/**/*.ts` to `include`; the rest of the file keeps its compact format.
- `package-lock.json` regenerated. `node_modules` was reinstalled because npm could not rename the old `miniflare`/`workerd` directories in place on this filesystem.
- Docs: Next.js 16 in `AGENTS.md`, `CLAUDE.md`, `README.md`; version table and I-30 updated.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 16.4.3 (Turbopack); all 8 routes generated; TypeScript passed.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/privacy` 200, `/terms` 200, `/api/health` 200, unknown route 404; `/image-opt` 301 to `/image-compressor`; no errors in the dev log.
- `npm run preview` — PASS with no escape flag. OpenNext built the Worker and `wrangler dev` served `/`, both tools, `/privacy`, `/terms`, `/sitemap.xml` and `/api/health` with 200; `/image-opt` and `/cnic-opt` returned 301 and resolved to the new routes; trailing slash returned 308 then 301.
- `git diff --check` — PASS.
- Manual browser checks and Lighthouse — NOT RUN. No browser is installed.

Not tested:
- Visual layout, tool flows, print/PDF/PNG, ads and keyboard checks in a real browser.
- `npm audit` — the install reported 6 high-severity advisories, but `npm audit --omit=dev` failed with a registry/network error. Needs a follow-up audit and a decision before production.
- npm printed allow-scripts warnings for `esbuild` and `workerd` postinstall scripts; the preview still ran with the bundled binaries.

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `342c907` — `chore: upgrade to next.js 16`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/9.

Follow-ups:
- Production still served the old deployment at the last check; after merge, the owner needs to confirm the Workers Build and deploy.
- Run `npm audit` when the registry is reachable and decide whether to update or accept the reported advisories.
- The CNIC engine footer still says "Prepared with cnic-copy-print-opt | Proprietary tool by Asad Bukhari"; owner decision pending.

---

## 2026-10-29 — SEO routes and content (redesign step 5)

Status: DEPLOYED
Branch: `feature/seo-pages-and-content` (stacked on `feature/mobile-first-cnic-tool`, PR #6)

Goal:
- Rename the tool URLs to `/image-compressor` and `/cnic-photocopy`, keep the old URLs working with `301`, and align titles, descriptions, canonicals, sitemap and internal links.
- Add the long-tail content, FAQs and legal pages from the approved redesign plan without claiming anything the tools cannot do.

Plan:
- Rename the route folders and add `301` redirects in `next.config.ts`.
- Update Header, Footer, home, tool and 404 links.
- Add long-tail content components for both tools, with one H1 per page and truthful copy.
- Add `/privacy`, `/terms` and `app/sitemap.ts`; link the legal pages from the footer.
- Update the root metadata, README, CLAUDE, AGENTS, IMPROVE and this log.
- Check typecheck, build, dev routes, redirects, sitemap, canonicals, copy and preview.

What changed:
- `app/image-opt` → `app/image-compressor`; `app/cnic-opt` → `app/cnic-photocopy`.
- `next.config.ts`: `301` redirects for both old slugs. Next normalizes a trailing slash with its own `308` before the `301`.
- `app/layout.tsx` and `app/page.tsx`: new home title, description, Open Graph copy; removed "Proprietary" and the suite language.
- Tool page metadata: `Image Compressor to 20KB, 50KB or 100KB` and `Print CNIC Front and Back on One A4 Page`, with new descriptions, canonicals and `og:url`.
- Added `components/ContentSheet.tsx`, `ImageOptContent.tsx`, `CnicOptContent.tsx`, `LegalPage.tsx`.
- Moved the 4-step how-tos out of the client tool components and into the server content components, then added the long-tail H2/H3 sections and FAQ lists.
- Added 12 image FAQs and 13 CNIC FAQs to `lib/data/initialData.ts`; removed the unused `REPO_INFO` block that repeated stale claims.
- Added `/privacy` and `/terms` (light layout); the footer now links to both. Contact details are omitted until the owner confirms a mailbox (I-14).
- Added `app/sitemap.ts` with fixed `lastModified` dates and the new routes.
- Updated `Header.tsx`, `Footer.tsx`, `HomeHub.tsx`, `not-found.tsx` and both tool components to the new slugs.
- Added a "Popular tasks" section on the home page linking to `#compress-jpg`, `#convert-formats`, `#how-to-print-cnic` and `#cnic-pdf` with `scroll-mt-24`.
- Updated `README.md`, `CLAUDE.md`, `AGENTS.md` and `IMPROVE.md` (I-05, I-07, I-20, I-28; new I-30).

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 15.5.25; `/` 107 kB, `/image-compressor` 114 kB, `/cnic-photocopy` 117 kB, `/privacy` and `/terms` 103 kB first load.
- `npm run dev` — PASS. `/` 200, `/image-compressor` 200, `/cnic-photocopy` 200, `/privacy` 200, `/terms` 200, `/api/health` 200, unknown route 404. The dev log had no errors.
- Redirects in dev — PASS: `/image-opt`, `/image-opt/`, `/cnic-opt` and `/cnic-opt/` all end at the new route with 200 after following; the first hop is `301` (trailing slash first gets Next's `308`).
- Sitemap in dev — PASS: `/sitemap.xml` 200 with `/`, `/image-compressor`, `/cnic-photocopy`, `/privacy`, `/terms` and a fixed `2026-10-29` date.
- Rendered HTML audit — PASS: one H1 per page; titles, descriptions and canonicals match the plan; no `class="dark"`, "up to 80%", "without quality loss", "anti-fraud", "Proprietary", "HEIC", "300 DPI" or "Official Use Only" in the visible copy; no old-slug links; home popular-task anchors exist on the target pages.
- `npm run preview` — FAIL. The script stops with `Next.js version 15.5.25 is not supported by the Next.js team.` This is a pre-existing version check, now recorded as I-30.
- OpenNext + Wrangler workaround — PASS. `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` succeeded and `wrangler dev` served `/`, both tools, `/privacy`, `/terms`, `/api/health` and `/sitemap.xml` with 200; the old slugs returned `301` and resolved to the new routes (trailing slash: `308` then `301`).
- `git diff --check` — PASS.
- Manual browser checks (375 px, 1280 px, tool flows, print/PDF/PNG, ads, keyboard) — NOT RUN. No browser is installed.
- Lighthouse — NOT RUN. Chrome/Lighthouse are not installed.
- Rich Results / schema validation — NOT RUN. JSON-LD is branch 6.

Not tested:
- Visual layout, tap targets, print output, PDF/PNG export, ad rendering and real-device behaviour.
- Search Console reindexing and the real-world redirect status in production.
- Legal wording and the missing contact channel need the owner's approval.

Docs updated:
- `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`.

Commit/PR:
- Commit: `17fe0fd` — `feat: add seo routes and long-tail content`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/7 (base `feature/mobile-first-cnic-tool`; retarget after PR #6 merges). Do not merge without approval.

Follow-ups:
- Branch 6: `robots.ts`, Open Graph images, JSON-LD, Twitter metadata, sitemap/robots verification.
- Owner decisions: approve the legal text and route rename, and confirm whether a contact email exists (I-14).
- I-30: upgrade Next.js or add `--dangerouslyUseUnsupportedNextVersion` to the OpenNext scripts; `npm run preview` and the normal deploy path currently fail.
- The generated CNIC sheet footer still reads `Prepared with cnic-copy-print-opt | Proprietary tool by Asad Bukhari` because the engine was not edited. This needs an owner decision.
- Rebase this branch onto `main` after PR #6 merges.

---

## 2026-10-29 — Mobile-first CNIC tool (redesign step 4)

Status: MERGED (production deploy unverified)
Branch: `feature/mobile-first-cnic-tool`

Goal:
- Make the CNIC tool usable on a 360 px phone: add the two card images, open settings only when needed, see a bounded preview, and reach Print/PDF/PNG before any ad.
- Remove the 300 DPI, true-size, anti-fraud, and engine-badge claims from the CNIC UI.

What changed:
- `components/CnicOptTool.tsx`: rewritten mobile-first layout. Mobile order is add images, collapsible print settings, preview + actions, one ad, then a 4-step how-to. Desktop uses a 5/7 split.
- Removed the dark "cnic-copy-print-opt engine" hero, version badge, "Official Use Only" stamp, and 1:1/true-size copy.
- The preview is now a bounded `max-h-[60vh]` white sheet with `object-contain`; no fixed 520 px box or `overflow-auto`.
- Settings are inside a native `<details>` panel with a compact summary, 44 px layout/filter buttons, 150 DPI paper sizes, card scale, and a purpose watermark.
- Actions are 48 px; Print, Download PDF and Download PNG are disabled until a front or back image is added. Popup blocking and PDF errors now appear inline instead of failing silently or using `alert`.
- Replaced `URL.createObjectURL` on every render with memoized front/back preview URLs and cleanup.
- Replaced the sample card's real-looking name/ID with obvious "SAMPLE" text and a "NOT A REAL DOCUMENT" label.
- Renamed "anti-fraud" to "purpose watermark" and removed the non-functional "CUSTOM TEXT" preset; the UI states that a watermark discourages casual reuse but does not prevent copying.
- Removed "FOR OFFICIAL USE ONLY" from the watermark presets.
- Moved the single ad below the preview/actions; removed the second ad unit.
- Added a 4-step "How to print CNIC front and back" section, a 100%-scale warning, a NADRA disclaimer, and a link to the image compressor.
- `lib/data/initialData.ts`: replaced the cnicOpt boundary-alignment/true-size/anti-fraud metadata with accurate copy.
- Updated `README.md` and `IMPROVE.md` (I-03, I-06, I-16).

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 15.5.25; `/cnic-opt` 117 kB first load.
- `npm run dev` — PASS. `/` 200, `/image-opt` 200, `/cnic-opt` 200, `/api/health` 200, unknown route 404. Dev log had no errors.
- Dev HTML audit on `/cnic-opt` — PASS: exactly one H1; new "Add the card images", "Print settings", "Purpose watermark", "Download PDF" and how-to copy present; no "cnic-copy-print-opt engine", "Official Use Only", or "anti-fraud" in the UI.
- The page metadata still contains the word "anti-fraud" until branch 5; that is not in the UI.
- `git diff --check` — PASS.
- `npm run preview` — NOT RUN (no routing/config change; branch 5).
- Manual CNIC flow (sample, front/back upload, every layout/filter/paper/scale/watermark, Print, PDF, PNG, popup-blocked path) — NOT RUN. No browser.
- Lighthouse — NOT RUN. No Chrome/Lighthouse.

Not tested:
- Real preview rendering, filter output, watermark placement, print/PDF/PNG, popup handling, and mobile layout.
- Ad rendering and CLS after the preview.
- The generated sheet footer still says `Prepared with cnic-copy-print-opt | Proprietary tool by Asad Bukhari` because `lib/utils/cnicOptimizer.ts` was not edited. This is visible in PNG/PDF output and needs a follow-up decision.

Docs updated:
- `README.md`, `IMPROVE.md`, `WORKLOG.md`.

Commit/PR:
- Commit: `c6d78cb` — `feat: make the CNIC tool mobile-first`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/6. Do not merge without approval.

Follow-ups:
- Branch 5: replace the CNIC page title/description (still "anti-fraud"), add the full long-tail content, and decide whether to change the engine footer string.
- Consider debouncing the preview (I-10) and the remaining object URLs in the engine (I-09).

---

## 2026-10-29 — Require a dev-server check and owner deploy

Status: TESTED
Branch: `docs/dev-server-first-rule`

Goal:
- Make local dev-server verification mandatory before commit, and make the owner's production deploy the final step.

What changed:
- `AGENTS.md`:
  - Step 4 (TEST) now requires `npm run dev` for changed routes.
  - Step 8 (VERIFY DEPLOY) now states that the owner runs the final production deploy and agents must not run `npm run deploy`.
  - Added a mandatory "Dev-server check" subsection with the routes, copy checks, dark-class check, log check, 375/1280 browser check, and the honesty rule.
  - Added the dev check to the manual checklist, end-of-session checklist, "When to stop and ask", and the WORKLOG template.
- `CLAUDE.md`: added the dev-server check to the testing note and "Do not run `npm run deploy`; the owner performs the final production deploy."

Tests run:
- Docs-only. No `typecheck`, `build`, or `preview` was run; no application code or config changed.
- `git diff --check` — PASS.
- Fact-check — PASS: the commands and routes match the current scripts and pages.
- The dev server was run on `feature/mobile-first-image-tool`; the result is recorded in that branch's entry. It was not rerun for this docs-only rule.

Not tested:
- Nothing in the runtime; this branch changes rules and docs only.

Docs updated:
- `AGENTS.md`, `CLAUDE.md`, `WORKLOG.md`.

Commit/PR:
- Commit: `55d2709` — `docs: require a dev-server check before deploy`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/5. Do not merge without approval.

Follow-ups:
- Rebase the open image-tool PR after this rule merges if `AGENTS.md` conflicts.

---

## 2026-10-29 — Mobile-first image tool (redesign step 3)

Status: TESTED
Branch: `feature/mobile-first-image-tool`

Goal:
- Make the image compressor usable on a 360 px phone: upload first, settings second, one clear action, results and download before any ad.
- Remove the unprovable HEIC, AVIF-export, 80%, 25 MB, and strip-EXIF/lossless claims from the image UI.

What changed:
- `components/ImageOptTool.tsx`: rewritten layout. Mobile order is upload, settings + Compress, results + comparison, then one ad, then a 4-step how-to. Desktop uses a 12-column grid with the settings card spanning two rows.
- Removed the dark "img-opt core engine" hero, version badge, rotated "EXIF Stripped" stamp, and the 80% claim.
- Output formats are now JPG, WebP and PNG. AVIF input is accepted when the browser can decode it; AVIF export is not offered.
- Removed the "Strip EXIF" and "Lossless quantization" controls. A short note now says EXIF/GPS is removed automatically by Canvas re-encoding.
- Removed the HEIC and 25 MB claims. The UI states that there is no enforced file-size limit.
- Replaced the fixed 320/400 px comparison with `aspect-[4/3]` mobile / `16/9` desktop and `max-h-[60vh]`; added a focus ring for the slider.
- Added 44 px controls, fieldset/legend for the format group, label/input associations, `aria-pressed` format buttons, a live status region, a visible error message, and descriptive alt text for original, compressed and thumbnail images.
- Results rows are keyboard-selectable buttons with a separate 44 px download button and label.
- Moved the single ad below the results and removed the second ad unit.
- Added a short "How to compress an image" section and a link to the CNIC tool.
- `lib/types.ts`: removed the unused `stripExif` and `lossless` fields.
- Updated `AGENTS.md`, `CLAUDE.md`, and `README.md` for the removed controls and AVIF output.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 15.5.25; `/image-opt` 115 kB first load.
- Built HTML audit on `/image-opt` — PASS: exactly one H1; 0 "img-opt core engine", "EXIF Stripped", "Strip EXIF", "Lossless quantization", "HEIC", or "25MB"; format buttons are JPG, WebP, PNG only.
- Metadata still contains "up to 80%" and AVIF until branch 5; that is outside this UI branch.
- Source audit — PASS: no `stripExif`/`lossless` references remain.
- `npm run dev` — PASS. `/` 200, `/image-opt` 200, `/cnic-opt` 200, `/api/health` 200, unknown route 404. Dev log had no errors.
- Dev HTML audit — PASS: `/` has no `class="dark"`; `/image-opt` has the new H1, "Add images", "Optimization settings", and "How to compress an image", with 0 hits for "img-opt core engine", "Strip EXIF", "Lossless quantization", "HEIC", or "25MB".
- `git diff --check` — PASS.
- `npm run preview` — NOT RUN (no routing/config change; branch 5).
- Manual image flow (drop/picker, demo, 20/50/100 KB, presets, slider, download, reset, error path) — NOT RUN. No browser.
- Lighthouse — NOT RUN. No Chrome/Lighthouse.

Not tested:
- Real upload/Canvas processing, target-size accuracy, compare slider touch/keyboard behavior, download, and mobile layout.
- Ad rendering and CLS after the image result.
- AVIF input on a browser that supports it.

Docs updated:
- `AGENTS.md`, `CLAUDE.md`, `README.md`, `IMPROVE.md`, `WORKLOG.md`.

Commit/PR:
- Commit: `72feb3e` — `feat: make the image tool mobile-first`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/4. Do not merge without approval.

Follow-ups:
- Branch 4: CNIC tool mobile order, responsive preview, settings details, accurate size/watermark copy.
- Branch 5: replace the image page title/description (still "up to 80%", "without quality loss", AVIF export) and add the full long-tail content.

---

## 2026-10-29 — Mobile-first layout (redesign step 2)

Status: TESTED
Branch: `feature/mobile-first-layout`

Goal:
- Replace the double mobile nav, sticky ad, desktop-first footer, and dark-panel home with a one-row mobile header, a menu panel, a 2-column footer, a mobile-first home, and ads that reserve their space.
- Remove the hard-coded "All Systems Active" badge and the false malicious-scanner claim, and make the file-handling modal keyboard accessible.

What changed:
- `components/Header.tsx`: one-row header (56/64 px) with brand + 44 px menu button on mobile; menu panel with Home, Image Compressor, CNIC Photocopy, and "How we handle files"; 44 px desktop nav; removes the second nav row, status badge, theme toggle remnant, scale ruler, and "Proprietary" label. Escape closes the menu and returns focus to the trigger; the menu closes on route change.
- `components/SiteShell.tsx`: skip link to `#main`, `max-w-6xl` container, `min-h-dvh`, and no sticky-ad padding/import.
- `components/Footer.tsx`: light 2-column mobile footer (brand, Tools, Site), 44 px links, no Enterprise/SSL/zero-retention claims; "Not affiliated with NADRA."
- `components/HomeHub.tsx`: mobile-first home with one H1, two honest tool cards, one responsive ad after the cards, a 3-step "How it works", a browser-processing note that names analytics/ads, and native `<details>` FAQ. Removed the "JOB SHEET", "Proprietary", 300 DPI, 80%, AVIF export, and anti-fraud claims from the home page.
- `lib/data/initialData.ts`: replaced the home FAQ with five truthful items (free, no upload, ID-1 usage, target-size range, 150 DPI / about 85 x 53 mm).
- `components/FaqList.tsx`: native `<details>`/`<summary>` accordion; no JS; 44 px summary; content stays in the DOM.
- `components/SecurityModal.tsx`: rewritten as a light bottom sheet on mobile; `aria-labelledby`, focus trap, Escape, focus restore, body scroll lock, 44 px close; removed the scanner claim; copy now names Google Analytics and ads.
- `components/AdBanner.tsx`: lazy by default, 12 px ad label, `scrolling="no"`, unchanged `srcDoc` iframe (no `sandbox`).
- `components/ResponsiveAd.tsx`: reserves 286 px mobile / 126 px desktop so the 250/90 swap cannot shift layout.
- `app/not-found.tsx` and `app/error.tsx`: one H1, 44 px links/buttons, plain copy, no jargon.
- Deleted `components/StickyMobileAd.tsx`.
- Updated `README.md` and `IMPROVE.md` (I-01, I-12, I-18).

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 15.5.25; `/` 107 kB, `/image-opt` 111 kB, `/cnic-opt` 113 kB first load.
- Built HTML audit on `/` — PASS: exactly one H1; 0 "All Systems Active"; 0 "JOB SHEET"; 0 "Enterprise"; 0 theme toggle; 0 sticky-ad close button; skip link and menu button present.
- Source audit — PASS: no `dark:`/`optipack-theme`/`ThemeToggle`/`StickyMobileAd` in `app`, `components`, or `lib`.
- `git diff --check` — PASS.
- `npm run preview` — NOT RUN. This branch does not change routing, headers, assets, or config; branch 5 will run it for redirects.
- Manual checklist (320/375/768/1280, tap targets, keyboard, OS dark mode, ad rendering, tool flows) — NOT RUN. No browser is installed.
- Lighthouse — NOT RUN. Chrome/Lighthouse are not installed.

Not tested:
- Real-device layout, horizontal overflow, tap-target spacing, menu focus order, modal focus trap in a browser.
- Ad iframe rendering, reserved-space CLS, and the Adsterra network.
- Tool pages still have their old hero ads and claims until branches 3 and 4.

Docs updated:
- `README.md`, `IMPROVE.md`, `WORKLOG.md`.

Commit/PR:
- Commit: `c37f26c` — `feat: rebuild the shell and home for mobile`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/3. Do not merge without approval.

Follow-ups:
- Branch 3: image tool mobile order, responsive compare, remove toggle/AVIF/HEIC/25 MB claims.
- Branch 4: CNIC tool mobile order, responsive preview, settings details, accurate size/watermark copy.
- Branch 5: `/privacy` and `/terms` links in the footer/header, new slugs, canonical, and the full long-tail content.
- Root metadata still says "Proprietary" and omits analytics/ads; branch 5 fixes it.

---

## 2026-10-29 — Light theme tokens (redesign step 1)

Status: TESTED
Branch: `feature/light-theme-tokens`

Goal:
- Make the site light-only, remove the dark theme and theme switch, and establish a contrast-safe light token set for the later mobile/SEO branches.

What changed:
- `app/globals.css`: new light tokens (`paper #f7f5ef`, `paper-2 #ffffff`, `paper-3 #f1ece2`, `line #e3ded3`, `rule #d8d2c6`, `ink #0f172a`, `ink-soft #475569`, `doc #0b6b4f`, `doc-bright #0f766e`, `doc-soft #e8f3ee`, `gold #8a6400`, `gold-soft #f6ecd8`, `stamp #b91c1c`); `color-scheme: light`; 3 px gold focus ring; removed the dark variant and `.dark body`; removed the unused `ink-2/3/4` and `rule-2` tokens.
- Added `@source not` for root Markdown, `.next`, and `.open-next`. Tailwind was scanning the tracked `.open-next` build output and the docs, which emitted 25 unused `.dark:` utilities into the production CSS. After the exclusion the built CSS contains zero `.dark` selectors.
- `app/layout.tsx`: removed `<html className="dark">`; added the Next.js `viewport` export with `themeColor: '#f7f5ef'` and `colorScheme: 'light'`; fixed the double space in the root description.
- Replaced the dark surface tokens and `dark:` utilities across all components with the light equivalents; converted the hero, tool panels, FAQ, content sheets, legal header, footer, modal, and 404/error surfaces to light.
- Deleted `components/ThemeToggle.tsx`; removed its import/render from the header.
- Fixed light-mode contrast on the image comparison labels, the CNIC rendering overlay, the CNIC PNG button, and the security modal headings.
- Updated `AGENTS.md`, `CLAUDE.md`, and `README.md` to remove the dark-mode/theme-switch rules and the `ThemeToggle` listing.

Tests run:
- `npm run typecheck` — PASS.
- `npm run build` — PASS. Next.js 15.5.25; 7 static pages; `/` 107 kB first load, `/image-opt` 111 kB, `/cnic-opt` 113 kB.
- Built CSS audit — PASS: 0 `.dark` selectors (file `583f2ca17f15e863.css`, 38,988 bytes).
- Built HTML audit — PASS: no `class="dark"`, `theme-color` is `#f7f5ef`, `color-scheme` is `light`.
- Source audit — PASS: `grep -rn "dark:\|className=\"dark\"\|optipack-theme\|@custom-variant dark" app components lib` returns 0.
- `git diff --check` — PASS.
- `npm run preview` — NOT RUN. This branch does not change routing, headers, assets, or dependencies; branch 5 will run it for redirects.
- Manual checklist (320/375/768/1280 widths, tap targets, OS dark-mode emulation, tool flows) — NOT RUN. No browser is installed in this environment.
- Lighthouse — NOT RUN. Chrome/Lighthouse are not installed.

Not tested:
- Visual appearance on a real phone or desktop browser.
- OS dark-mode emulation in DevTools.
- Any tool flow (no logic changed).
- Cloudflare/OpenNext preview and deploy.

Docs updated:
- `AGENTS.md`, `CLAUDE.md`, `README.md`, `IMPROVE.md`, `WORKLOG.md`.

Commit/PR:
- Commit: `8d6f439` — `feat: switch to a light-only theme`.
- PR: https://github.com/asad-bukhari/photoshop-opt-website/pull/2. Do not merge without approval.

Follow-ups:
- Branch 2: mobile-first header/footer/home/shell and ad placement.
- Branch 5/6: create the light OG images and icon; they do not exist on `main` and were not part of this branch.
- Manual visual and contrast checks on a real browser.

---

## 2026-10-29 — Mobile-first, light-only redesign and SEO plan

Status: IN PROGRESS (approved; implementation split into seven branches)
Branch: not created yet (see Blockers; the working tree is dirty on `main`)

Goal:
- Redesign the public site mobile-first and light-only, remove dark mode, and make the page names, titles, headings, and copy accurate and search-friendly.
- Keep the Canvas engines in `lib/utils/*` untouched. This is a UI, layout, content, and metadata task.

Scope guardrails:
- Do not change processing logic, the Adsterra `srcDoc`/no-sandbox approach, the jsPDF CDN, the GA literal script, `output: "standalone"`, the `build` script, the `NODE_OPTIONS` flags, or the Worker name `optipack-portal`.
- Do not add dependencies, fonts, or third-party scripts.
- No code comments.

### Blockers found before planning

These must be resolved before any implementation branch is created.

1. **The working tree is not clean on `main`.** There is a large staged changeset (privacy, terms, sitemap, robots, OG images, JSON-LD, content sheets, redirect template) plus modified `.open-next/*` build output and an unstaged change to `app/layout.tsx` that adds a Google AdSense script (`ca-pub-7666939548584268`). Editing on `main` is against `AGENTS.md`, and committing the tree as-is would mix unrelated work.
2. **The AdSense script is an unapproved third-party script.** It is unstaged, not documented, and overlaps Adsterra. It must be removed or explicitly approved and documented before `app/layout.tsx` is committed.
3. **`git diff --check` currently fails** on tracked `.open-next/server-functions/default/handler.mjs` trailing whitespace. Source files are clean. This is build output; see `IMPROVE.md` I-17.
4. **`npm run typecheck` passes** on the current working tree (verified 2026-10-29). No implementation has started.
5. **No browser or Lighthouse is installed** in this environment. Local Lighthouse is not possible without installing Chrome/Lighthouse (needs approval). PageSpeed Insights can be run on the deployed URL after merge.

### A. Audit of the current code

#### A1. Dark mode

| Area | File / line | Finding |
| --- | --- | --- |
| Root class | `app/layout.tsx:53` | `<html lang="en" className="dark">` forces the dark look before paint. |
| Theme variant | `app/globals.css:3` | `@custom-variant dark (&:where(.dark, .dark *));` |
| Dark body | `app/globals.css:42-44` | `.dark body { @apply bg-ink text-paper; }` |
| Theme switch | `components/ThemeToggle.tsx:7,10,13,19` | Defaults to dark, reads/writes `localStorage['optipack-theme']`, toggles `.dark` in an effect. |
| Header usage | `components/Header.tsx:7,91` | Imports and renders `ThemeToggle`. |
| `dark:` classes | 196 occurrences in 11 files | `CnicOptTool` 53, `ImageOptTool` 51, `Footer` 26, `HomeHub` 26, `Header` 17, `ThemeToggle` 6, `LegalPage` 5, `StickyMobileAd` 5, `AdBanner` 3, `error` 2, `not-found` 2. |
| Always-dark panels | `HomeHub.tsx:13,150`, `ImageOptTool.tsx:148,371`, `CnicOptTool.tsx:303,564`, `SecurityModal.tsx:14-15`, `ContentSheet.tsx:5`, `FaqList.tsx:9`, `LegalPage.tsx:12`, `Footer.tsx:13` | Hero, tool preview, FAQ/content, modal, and footer are dark by design (`bg-ink-*`, `text-paper`) even in light mode. |
| OG images | `lib/ogImage.tsx:21` | OG cards use the dark `#0b0e13` background. |
| Icon | `app/icon.svg` | Dark background square. |

Sections that need a light redesign: home hero, home tool cards, home FAQ, both tool headers, image comparison panel, CNIC preview panel, content sheets, FAQ list, security modal, footer, legal page header, 404/error, OG images, icon.

#### A2. Mobile problems

| Area | File / line | Finding |
| --- | --- | --- |
| Double navigation | `Header.tsx:49-70` (desktop nav hidden below `lg`) and `Header.tsx:95-113` (second mobile nav row) | Two stacked nav rows on mobile; the top row also holds status, lock, and theme controls. |
| Header height | `Header.tsx:26` | Fixed `h-16` (64 px) plus a ~36 px sub-nav = ~100 px before content. |
| Sticky ad overlap | `SiteShell.tsx:13` (`pb-16`), `StickyMobileAd.tsx:16` (`fixed inset-x-0 bottom-0 z-50`) | The 320x50 bar covers the bottom of the viewport and the last content. Its close button is 24x24 px (`StickyMobileAd.tsx:17-23`). |
| Fixed CNIC preview | `CnicOptTool.tsx:575` | `h-[520px]` with `overflow-auto`; on a 360x640 phone the preview alone is taller than the visible area. |
| Fixed compare view | `ImageOptTool.tsx:390` | `h-[320px] md:h-[400px]`; can overflow narrow screens and is taller than needed. |
| Tap targets | `Header.tsx:82-89` (32 px lock), `ImageOptTool.tsx:476-485` (32 px download), `CnicOptTool.tsx` controls, `AdBanner.tsx:38` label, `StickyMobileAd.tsx:17-23` (24 px close) | Many controls are below 44x44 px. |
| Small text | 58 matches for `text-[9px]`/`[10px]`/`[11px]` and fixed heights | Labels, nav, status, ad label, and helper text are 9-11 px. Body copy is often 12 px (`text-xs`). |
| Desktop-first grids | `ImageOptTool.tsx:182`, `CnicOptTool.tsx:337` | `grid-cols-1 lg:grid-cols-12`; the two-column tool layout only starts at 1024 px. Home cards start at `md` (`HomeHub.tsx:43`). |
| Footer grid | `Footer.tsx:15` | `grid-cols-1 md:grid-cols-4`; mobile gets a long single column. |
| Horizontal scroll risk | `CnicOptTool.tsx:575` (`overflow-auto`), long mono strings, fixed-width ad units | Needs a real 320 px check after redesign. |
| Layout shift | `ResponsiveAd.tsx:13-28`, `ImageOptTool.tsx:370-426`, `CnicOptTool.tsx:583-588` | The ad placeholder swaps 250 px to 90 px after hydration; result images have no width/height, so the page grows when a result appears. |
| Ads before the tool | `HomeHub.tsx:40`, `ImageOptTool.tsx:179`, `CnicOptTool.tsx:334` | A responsive ad sits between the heading and the tool. On mobile the main action can be pushed below the fold. |

#### A3. SEO problems

| Area | File / line | Finding |
| --- | --- | --- |
| Nav labels | `Header.tsx:12-13` | `image-optimation`, `cnic-copy-print-opt` are code-style names, and "optimation" is a typo. |
| Jargon in copy | `HomeHub.tsx:20,158`, `ImageOptTool.tsx:159`, `CnicOptTool.tsx:314`, `Footer.tsx:27-28,40,113`, `initialData.ts:4` | "JOB SHEET", "Proprietary tech", "img-opt core engine", "cnic-copy-print-opt engine", "Enterprise Tools", "Portal Enterprise Suite", "Zaibi Tools Enterprise". |
| Typos / double spaces | `SecurityModal.tsx:32` ("compression  and"), `SecurityModal.tsx:19`, `initialData.ts` | Fix all visible copy. |
| Titles / descriptions | `image-opt/page.tsx:9-25`, `cnic-opt/page.tsx:9-25`, `layout.tsx:28-47` | "Proprietary", "without quality loss", "up to 80%", "true-size 300 DPI", "anti-fraud" are unproven or wrong. |
| H1 | `HomeHub.tsx:24`, `ImageOptTool.tsx:163`, `CnicOptTool.tsx:318` | One H1 per page is correct, but the H1s are jargon-heavy and the tool H1 sits inside a dark hero. |
| Heading order | `ContentSheet.tsx`, `FaqList.tsx` | H2 sections then H3 questions is correct; keep it. |
| Sitemap / robots | `app/sitemap.ts`, `app/robots.ts` | They exist only in the staged changes; `sitemap.ts:6` uses `new Date()` on every request, so `lastmod` changes constantly. |
| Canonical | Page files | Exists in staged work; must move with the new URLs. |
| OG / Twitter | `app/opengraph-image.tsx`, per-page OG files | Exists only in staged work; dark design; claims 300 DPI and "Up to 80%". No `twitter-image` (X falls back to `og:image`). |
| JSON-LD | `lib/schema.ts`, `app/*/page.tsx` | Exists only in staged work. `SoftwareApplication` has no rating/review, so it is not eligible for the Google software-app rich result. `FAQPage` is included although Google removed FAQ rich results in May 2026. |
| Internal links | Content sheets | No links between the two tools and no link to privacy from the tool content. |
| Image alt text | `ImageOptTool.tsx:391,398,457`, `CnicOptTool.tsx:367,394,586` | Generic "Original", "Optimized", "thumbnail", "Front", "Back", "A4 CNIC print sheet". |
| Privacy claim | `HomeHub.tsx:31`, `Footer.tsx:33,104-106`, `SecurityModal.tsx:30-34`, `initialData.ts:87` | "Files never leave your device" is true of the tool but omits that GA and third-party ads load. The claim must say both. |
| Sitemap `lastModified` | `app/sitemap.ts:6` | `new Date()` on every request; use a fixed date or real per-page dates. |
| Schema injection | `components/JsonLd.tsx` | Static data today, but stringify without escaping `<`; escape it to be safe. |
| Redirects | `next.config.ts` | No redirects yet. Next's `permanent: true` returns 308, not 301; use `statusCode: 301` to meet the requirement. |

### B. Research summary (observed 2026-10-29)

No search volumes are claimed. Query demand below comes from Google Autocomplete suggestions for Pakistan (`gl=pk`, `hl=en`) and DuckDuckGo result pages, both observed on 2026-10-29. Autocomplete shows query variants, not traffic.

#### B1. What people search for

| Query family | Observed variants (Pakistan) | Intent |
| --- | --- | --- |
| Compress image to a KB limit | "compress image to 20kb", "compress image to 20kb online free", "compress image to 50kb", "compress image to 100kb", "compress image to 100kb passport size", "image compressor 20kb to 50kb", "resize image to 20kb 600*800" | Transactional, immediate. Users have a hard upload limit (job, visa, exam, government form) and want the file under it now. |
| CNIC front and back | "cnic front and back in one page", "cnic front and back merge online", "cnic front and back print online", "cnic front and back picture" | Transactional. Users want one printable page, often from a phone, for a bank, visa, or job form. |
| CNIC photocopy | "cnic photocopy online", "cnic photocopy maker", "cnic photocopy size", "cnic photocopy size in inches", "nadra cnic photocopy online" | Transactional plus informational: correct size, legitimacy, and how to print. |
| Passport / ID photo | "passport photo size in pakistan", "passport photo size in pixels", "passport photo size in inches", "passport photo size maker" | Informational at first, then transactional. |
| WebP conversion | "webp converter to jpg", "webp converter to png", "webp converter bulk", "webp converter and compressor" | Transactional. Conversion and compression are often the same job. |

Implications: the image page should own "compress to 20/50/100 KB" in its title, H1, and body, not only "batch optimization". The CNIC page should use "photocopy" and "front and back on one A4 page" language. The tool must be usable on a phone in one thumb reach.

#### B2. What the likely ranking pages do

| Page | URL / title pattern | What it does |
| --- | --- | --- |
| Toolsy Hub ID card copy | `/tools/id-card-copy`; H1 "ID Card Copy"; "CNIC front and back on one A4 page" | Tool above the fold, actual size 85.6 x 54 mm, PDF/JPG, crop/rotate, short how-to, FAQ, sources, related tools, phone-first copy. |
| BolPakistan CNIC | `/cnic`; H1 about printing both sides on one page | Tool first, then a very long page of unrelated MCQ links. Relevant tool, poor page focus. |
| ResizePixel 20 KB | `/en/compress-image-to-20-kb`; title matches the query exactly | Exact-intent URL, tool first, minimal copy. |
| OnlineMiniTools 20 KB | `/image-compressor/compress-image-to-20kb` | Exact-intent URL, mentions passport photos, exam forms, job portals. |
| BulkImage 20 KB | `/compress-image-to-20kb` | Says "process JPG, PNG or WebP locally in your browser" and shows real output size. |
| iLoveIMG | `/compress`; H1 "Compress Image" | Broad tool page, very fast, no size-specific URL. |

Common pattern: keyword slug, title/H1 matching the job, tool above the fold, a short how-to, an FAQ, and related tools. Exact-size URLs are common, but one well-written page can cover 20/50/100 KB with separate H2s and a target-size control.

Our own `/cnic-opt` currently appears second in DuckDuckGo for `cnic front and back in one page print` with the title "CNIC Front & Back A4 Print Optimizer" (observed 2026-10-29). That is a real ranking to protect when changing the URL.

#### B3. Current Google guidance

- Titles: every page needs a unique, descriptive, concise `<title>`. Google truncates by device width, not a fixed character count. Avoid keyword stuffing and boilerplate. Google may use the H1 or other prominent text if the title is weak. Source: Google, "Influencing your title links", last updated 2025-12-10, https://developers.google.com/search/docs/appearance/title-link
- Mobile-first indexing: Google indexes and ranks the mobile version. Mobile and desktop must have equivalent content, headings, metadata, structured data, and alt text. Ads must not harm the mobile page. Source: Google, "Mobile site and mobile-first indexing best practices", last updated 2025-12-10, https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
- SEO basics: descriptive URLs, unique helpful content, good link text, descriptive alt text, sitemaps, and avoiding distracting ads. Source: Google SEO Starter Guide, https://developers.google.com/search/docs/fundamentals/seo-starter-guide (retrieved 2026-10-29)
- Structured data: `SoftwareApplication` rich results require `name`, `offers.price`, and a rating or review. We have no legitimate ratings, so we must not add fake ones; the markup can still describe the app but will not produce a rich result. Source: Google, "Software app (SoftwareApplication) structured data", last updated 2026-09-08, https://developers.google.com/search/docs/appearance/structured-data/software-app
- FAQ rich results were deprecated: "This feature will no longer appear in Google Search starting May 7, 2026." The documentation was removed on 2026-06-15. Source: Google Search Central documentation updates, https://developers.google.com/search/updates
- Breadcrumbs appear on desktop search results, not mobile (January 2025 update). `BreadcrumbList` is still valid markup, but do not expect a mobile breadcrumb rich result.
- Core Web Vitals: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 at the 75th percentile. Source: web.dev, "Web Vitals", last updated 2024-10-31, https://web.dev/articles/vitals
- Tap targets: WCAG 2.2 SC 2.5.8 (AA) requires at least 24x24 CSS px or sufficient spacing; 44x44 is the enhanced/best-practice target used in this plan. Source: W3C WAI, "Understanding SC 2.5.8 Target Size (Minimum)", updated 2026-05-11, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Tailwind is mobile-first: unprefixed utilities apply to all sizes, `sm:`/`md:`/`lg:` only add changes at and above the breakpoint. Source: Tailwind CSS v4.3 "Responsive design", https://tailwindcss.com/docs/responsive-design (retrieved 2026-10-29)

#### B4. Next.js 15 App Router SEO features

- `metadata` / `generateMetadata` for title, description, canonical, OG, Twitter; `metadataBase` makes relative URLs absolute. Metadata merges shallowly; a child `openGraph` replaces the parent's. Source: Next.js "generateMetadata", last updated 2026-08-19, https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- `app/sitemap.ts` returns `MetadataRoute.Sitemap`; `app/robots.ts` returns `MetadataRoute.Robots`; file-based `opengraph-image.tsx` generates OG images and adds the tags. Source: Next.js "sitemap.xml", last updated 2026-08-18, https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
- `redirects()` in `next.config.ts`; `permanent: true` uses 308. To return 301, use `statusCode: 301` (do not combine with `permanent`). Source: Next.js "redirects", last updated 2026-06-30, https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects
- `metadata.themeColor` and `metadata.colorScheme` are deprecated in favor of the `viewport` export, which is how the light `theme-color` and `color-scheme` will be set.

### C. The plan

#### C1. Design direction (light only)

Palette: keep the existing token names where possible. Remove the `ink-2/3/4` and `rule-2` dark-surface tokens once no component uses them.

| Token | New value | Use | Contrast |
| --- | --- | --- | --- |
| `paper` | `#f7f5ef` | Page background | base |
| `paper-2` | `#ffffff` | Cards, header, modal | base |
| `paper-3` | `#f1ece2` | Subtle fills, inputs | base |
| `line` | `#e3ded3` | Default borders | decorative |
| `rule` | `#d8d2c6` | Stronger rules, print marks | decorative |
| `ink` | `#0f172a` | Primary text | 16.4:1 on paper |
| `ink-soft` | `#475569` | Secondary text | 7.0:1 on paper |
| `doc` | `#0b6b4f` | Primary buttons, links | 6.0:1 on paper; white on it 6.5:1 |
| `doc-bright` | `#0f766e` | Link hover, small accents | 5.0:1 on paper |
| `gold` | `#8a6400` | Accent text/rules; white text on gold is 5.4:1 | 4.9:1 on paper |
| `gold-soft` | `#f6ecd8` | Gold tint background | new token |
| `doc-soft` | `#e8f3ee` | Green tint background | new token |
| `stamp` | `#b91c1c` | Errors, destructive | 5.9:1 on paper |

Rules: no raw hex in components; no `dark:` classes; `:root { color-scheme: light; }`; `focus-visible` 3 px `gold` outline with 2 px offset; `::selection` gold-soft/ink; no heavy `shadow-2xl`; one soft shadow on cards only.

Type scale (mobile first):
- Body 16 px / 1.6; secondary 14 px / 1.5; minimum visible text 12 px, only for uppercase mono labels, never body.
- H1 30 px / 1.15, `sm` 36 px, `lg` 48 px.
- H2 22 px / 1.25, `sm` 28 px.
- H3 18 px.
- Buttons 16 px semibold; inputs 16 px (prevents iOS zoom); labels 14 px.

Spacing: 4/8/12/16/24/32/48/64; page padding 16 px, `sm` 24 px, `lg` 32 px; container `max-w-6xl`; section gap 32-48 px; card padding 16-24 px; card radius 12 px; button/input radius 8 px; min height 44 px.

Document / print identity, kept but lightened: thin rules, small mono labels, corner marks used on 1-2 panels only, a "sheet" card with a white surface and a 1 px rule. Remove the rotated "Proprietary", "Official Use Only", "SSL Secure", "All Systems Active", and stamp-like decoration that implies official status.

Page-by-page at 360 px first:

| Page / part | 360 px | Tablet (768) | Desktop (1024+) |
| --- | --- | --- | --- |
| Header | 56-64 px single row: logo + "Menu" button. Menu opens a panel with Home, Image Compressor, CNIC Photocopy, Privacy, Terms, each 44 px tall. No second nav row. | Same header; nav can show inline from `md`. | Logo + inline nav + "How we handle files" link. |
| Home | H1, 2-sentence intro, two stacked tool cards, one ad after the cards, 3-step "How it works", privacy note, FAQ in native `<details>`, footer. | Tool cards 2-up; ad leaderboard after cards. | Tool cards 2-up with more detail; leaderboard; two-column FAQ optional. |
| Image tool | H1/intro, upload dropzone, format/size/preset controls, full-width "Compress images" button, results + comparison, download, then one ad, then how-to/FAQ. No ad before the upload. | 2-column: controls left, upload/results right. | 12-column: controls 4, upload/results 8; second ad below results. |
| CNIC tool | H1/intro, front/back upload, sample button, collapsible settings (closed by default), A4 preview, Print/PDF/PNG buttons, then one ad, then how-to/FAQ. | 2-column: upload/settings left, preview/actions right. | 5/7 split; second ad below actions. |
| Footer | 2-column link lists (Tools, Legal), then brand/contact, then a one-line copyright. No 4-column desktop grid only. | 3-4 columns. | 4 columns. |
| Security modal | Full-width sheet, scrollable, close 44 px, Escape closes, focus trapped and restored. | Centered max-w-lg. | Same. |
| 404 / error | One H1, one sentence, two 44 px links (Home, Image Compressor). | Same. | Same. |

Remove:
- `components/ThemeToggle.tsx` (delete the file).
- Every `dark:` class (196 occurrences).
- `@custom-variant dark`, `.dark body`, `<html className="dark">`.
- `optipack-theme` localStorage reads/writes. No theme storage remains.
- `StickyMobileAd.tsx` (recommended; see DECISIONS).
- `ink-2`, `ink-3`, `ink-4`, `rule-2` tokens after replacement.
- Add `color-scheme: light` and `viewport.themeColor = '#f7f5ef'`, `colorScheme: 'light'`.

Tool logic stays untouched: `lib/utils/imageOptimizer.ts` and `lib/utils/cnicOptimizer.ts` are not edited.

#### C2. Mobile-first rules for the build

- Base classes target 320-375 px. Add `sm:`/`md:`/`lg:` only to enhance. Never use `sm:` for the mobile layout.
- Minimum 44x44 px for every interactive target (links in a sentence excepted). Inputs and selects min-height 44 px and 16 px text.
- Body text 16 px; secondary 14 px; no visible text below 12 px; 12 px only for non-essential mono labels.
- No horizontal scroll at 320 px. Replace fixed heights with `aspect-ratio`, `min-h`, `max-h` + `dvh`/`vh`. Use `min-w-0`, `break-words`, and `overflow-wrap:anywhere` on long mono strings. Verify `document.documentElement.scrollWidth <= window.innerWidth` at 320/375/414.
- One mobile header row + a menu panel. No stacked double nav. Primary tool actions are full-width and within thumb reach; no sticky action bar that covers content.
- Tool order guarantees the main action is reachable before any ad: upload -> settings -> primary button -> result/download -> ad.
- Ads: keep the existing Adsterra `srcDoc` iframes, no `sandbox`, keys in `lib/data/ads.ts`. Only change placement and reserve space. One unit on mobile, at most two on desktop. No sticky bar. Label at 12 px. Keep ads at least 24 px away from buttons.
- Reserve exact ad height including the label (see C2 ad plan) so the unit cannot shift layout. Use `loading="lazy"` below the fold.
- Use native `<details>` for FAQ and advanced settings; content stays in the DOM for indexing.
- Safe areas: add `padding-bottom: env(safe-area-inset-bottom)` on the footer and on any bottom action bar. If no sticky bar, the footer still gets the inset.
- Test with keyboard only: skip link, tab order, visible focus, Escape closes the menu/modal, focus returns to the trigger.
- Respect `prefers-reduced-motion` (already in `globals.css`).

Ad placement plan:

| Page | Mobile (<= 767 px) | Desktop (>= 768 px) |
| --- | --- | --- |
| Home | One 300x250 after the two tool cards; reserved 250 px + 20 px label + 12 px gap. | 728x90 leaderboard after the tool cards; one 300x250 after the FAQ if it does not push content too far. |
| Image tool | One 300x250 after the result/download block; reserved space; lazy. | 728x90 below the results; optional 300x250 in the left column below the controls (sticky-free). |
| CNIC tool | One 300x250 after Print/PDF/PNG; reserved space; lazy. | 728x90 below the actions; optional 300x250 below the settings column. |
| Sticky bar | Removed. | Not applicable. |

Do not add new ad scripts, networks, or keys. Keep `AD_NETWORK_DOMAIN` and the three existing units.

#### C3. SEO plan

##### C3.1 URLs and navigation labels

| Page | Option A (recommended) | Option B | Recommendation and reason |
| --- | --- | --- | --- |
| Image tool | `/image-compressor` — nav "Image Compressor" | `/compress-image` — nav "Compress Image" | A. "image compressor" is the noun users type and matches the broad 20/50/100 KB intent; one page can cover all target sizes. `/compress-image` is also good but narrower as a page name. |
| CNIC tool | `/cnic-photocopy` — nav "CNIC Photocopy" | `/cnic-print` — nav "CNIC Print" | A. "cnic photocopy online", "cnic photocopy maker", and "cnic front and back in one page" are the observed queries; "photocopy" carries the copy intent. B is shorter and closer to "cnic print", but less specific. |
| Home | `/` — nav "Home" | keep `/` | Keep. |
| Privacy / Terms | `/privacy`, `/terms` | keep | Keep. |

URL change rules: 301 from `/image-opt` to `/image-compressor` and from `/cnic-opt` to `/cnic-photocopy` in `next.config.ts` using `statusCode: 301` (Next's `permanent: true` is 308). Update canonical, OG URLs, sitemap, Header, Footer, content links, and JSON-LD. Verify with `curl -sI` in `npm run preview`. Keep the redirects indefinitely. Resubmit the sitemap in Search Console after deploy.

##### C3.2 Exact metadata and page copy

Home (`/`):

- Title: `Zaibi Tools — Image Compressor & CNIC Print Tool` (50 chars)
- Description: `Compress images to 20KB, 50KB or 100KB and print CNIC front and back on one A4 page. Free tools that run in your browser.` (130 chars)
- H1: `Compress images and print CNIC copies in your browser`
- Intro: `Zaibi Tools has two free tools: an image compressor for JPG, PNG and WebP files, and a CNIC print tool that puts the front and back of an ID card on one A4 page. Both run in your browser.`
- H2 outline: `Two tools, one page`; `Popular tasks`; `How it works`; `Why the tools run in your browser`; `Common file-size limits`; `Frequently asked questions`
- `Popular tasks` links: `Compress an image to 20KB`, `Compress an image to 50KB`, `Compress an image to 100KB`, `Print CNIC front and back on A4`, `Make a CNIC photocopy PDF`, `Convert PNG to WebP`. Use descriptive anchor text and link to the matching tool section. Do not create separate pages for each task.
- Image alt text: the logo mark is decorative (`aria-hidden`); the two tool-card icons are decorative. There are no content images on the home page.

Image tool (`/image-compressor`):

- Title: `Image Compressor to 20KB, 50KB or 100KB | Zaibi Tools` (56 chars)
- Description: `Compress JPG, PNG or WebP images to 20KB, 50KB, 100KB or a custom size. Convert to WebP and remove EXIF location data in your browser.` (140 chars)
- H1: `Compress an image to 20KB, 50KB or 100KB`
- Intro: `Choose a target size, upload one or more images, and download the compressed files. Processing happens in your browser; the tool does not upload your images.`
- H2 outline: `How to compress an image`; `Compress a JPG to 20KB, 50KB or 100KB`; `Compress a PNG to 20KB`; `Compress several images at once`; `Compress an image for a job, visa or exam form`; `Convert PNG to WebP or WebP to JPG`; `Remove EXIF location data`; `Resize for Instagram and passport photos`; `Where your files go`; `Frequently asked questions`
- H3 long-tail subsections:
  - Under `Compress a JPG to 20KB, 50KB or 100KB`: `Compress a photo to 20KB`, `Compress a photo to 50KB`, `Compress a photo to 100KB`, `Compress to 200KB or 1MB`.
  - Under `Compress a PNG to 20KB`: `Why PNG ignores the target size`, `Convert PNG to JPG or WebP to hit a KB limit`.
  - Under `Compress several images at once`: `Batch select images`, `Process images one at a time`.
  - Under `Compress an image for a job, visa or exam form`: `JPG or WebP for an upload form`, `Check the result before you submit`.
  - Under `Convert PNG to WebP or WebP to JPG`: `PNG to WebP`, `WebP to JPG`, `JPG to WebP`.
  - Under `Resize for Instagram and passport photos`: `Passport photo 600x600 px`, `Instagram 1080x1080`, `Instagram Story 1080x1920`, `LinkedIn banner 1584x396`.
- H2 body points:
  - How to: upload, choose format, set target KB, compress, download.
  - Target size: the engine lowers quality and, if needed, resolution until the output fits or reaches the smallest size it can produce. PNG ignores the target (lossless).
  - WebP: choose WebP for smaller web files; AVIF export is not offered because browser AVIF encoding is unreliable and the current fallback writes WebP bytes (see Claims).
  - EXIF: Canvas re-encoding drops EXIF/GPS automatically; no separate switch.
  - Presets: Instagram 1080x1080, Story 1080x1920, LinkedIn 1584x396, passport 600x600, e-commerce 800x800; presets crop to fill.
  - Privacy: the tool does not upload files; the site loads analytics and ads.
  - PNG: the PNG export is lossless and ignores the target size. To reach 20/50/100 KB, choose JPG or WebP instead. This is the honest answer for the "compress PNG to 20KB" query.
  - Custom pixels: the tool offers presets, not arbitrary width/height fields. Do not claim a 600x800 resize unless that UI is added.
- Image alt text:
  - Original comparison image: `Original version of {file name}`
  - Optimized comparison image: `Compressed {format} version of {file name}`
  - Result thumbnail: `Compressed preview of {file name}`
  - Demo: `Sample gradient image used for the compression demo`
- FAQ:
  1. `How do I compress an image to 20KB?` — `Upload a JPG, PNG or WebP image, set Target file size to 20 KB, then select Compress images. The tool lowers quality and, if needed, resolution until the file fits the target or reaches the smallest output it can produce.`
  2. `Can I compress an image to 50KB or 100KB?` — `Yes. Enter 50 or 100 in the target size field. You can enter any target from 1 to 10,240 KB, and the result depends on the image content and output format.`
  3. `Does compression remove EXIF GPS data?` — `Yes. The browser re-encodes the image through the Canvas API, which drops EXIF metadata such as GPS coordinates, camera model and timestamps. The tool does this automatically; there is no separate switch.`
  4. `Can I convert PNG to WebP?` — `Yes. Choose WebP as the output format. WebP is usually smaller than PNG at a similar visual quality. This tool exports JPG, PNG or WebP; it does not export AVIF.`
  5. `Is there a file size limit?` — `The tool does not enforce a file size limit. Very large images can be slow or run out of memory on a phone, so resize unusually large files before uploading.`
  6. `Are my images uploaded?` — `No. The tool decodes and re-encodes each image in your browser and does not send the file to a server. The site itself loads Google Analytics and third-party ads; see the privacy policy.`
  7. `Can I resize an image for Instagram or a passport photo?` — `Yes. Choose a preset: Instagram square 1080x1080, Instagram story 1080x1920, LinkedIn banner 1584x396, passport photo 600x600, or e-commerce thumbnail 800x800. Presets crop the image to fill the frame.`
  8. `Can I compress a PNG to 20KB?` — `Not with the PNG export, because PNG is lossless and ignores the target size. To reach 20 KB, choose JPG or WebP, which re-encode the image and can reduce the file size.`
  9. `Can I compress an image to 20KB without losing quality?` — `At very small sizes, some quality loss is usually unavoidable, especially for large photos. Use the comparison slider to check the result; the tool lowers quality and resolution only as needed to approach the target.`
  10. `Can I convert WebP to JPG?` — `Yes. Upload a WebP image and choose JPG as the output format. The browser decodes the WebP file and re-encodes it as JPG.`
  11. `Can I compress several images at once?` — `Yes. Select multiple files at once. They are processed one at a time in your browser, and each result is listed with its before and after size.`
  12. `Can I choose an exact pixel size such as 600x800?` — `The tool offers presets rather than free width and height fields. The available presets are original, Instagram square 1080x1080, Instagram story 1080x1920, LinkedIn banner 1584x396, passport 600x600 and e-commerce 800x800.`

CNIC tool (`/cnic-photocopy`):

- Title: `Print CNIC Front and Back on One A4 Page | Zaibi Tools` (56 chars)
- Description: `Put CNIC front and back on one A4 page at card size. Choose a layout, improve a phone photo, add a watermark, then print or save PDF.` (140 chars)
- H1: `Print CNIC front and back on one A4 page`
- Intro: `Upload a photo or scan of each side. The tool places both sides on a card-sized sheet, lets you adjust the layout and filter, and exports a print-ready PDF or PNG.`
- H2 outline: `How to print CNIC front and back on A4`; `CNIC photocopy size in mm, cm and inches`; `CNIC front and back on one page as PDF`; `Print CNIC on A4 at home`; `Print 2 or 4 copies on one sheet`; `CNIC copy for a bank, visa or job form`; `CNIC photocopy without Photoshop or Word`; `Improve a phone photo`; `Where your files go`; `Frequently asked questions`
- H3 long-tail subsections:
  - Under `CNIC photocopy size in mm, cm and inches`: `CNIC size in pixels at 150 DPI`, `Why the print scale matters`, `Check the size with a ruler`.
  - Under `CNIC front and back on one page as PDF`: `Merge front and back into one PNG`, `Save the sheet as PDF`.
  - Under `Print 2 or 4 copies on one sheet`: `Dual copy`, `Quad copy`, `Pakistani grid layout`.
  - Under `CNIC copy for a bank, visa or job form`: `Bank verification watermark`, `Visa and passport watermark`, `Job application copy`.
  - Under `CNIC photocopy without Photoshop or Word`: `Use your phone`, `No software install`, `Works in the browser`.
- H2 body points:
  - How to: upload front and back, keep A4 + centered stacked, check scale, print or download.
  - Size: ID-1 is 85.60 x 53.98 mm = 8.56 x 5.40 cm = 3.37 x 2.13 inches; the tool draws each card at about 84.7 x 53.3 mm (500x315 px at 150 DPI) on A4. Print at 100%, not "fit to page"; check with a ruler.
  - PDF/PNG: the PDF contains the sheet; the PNG is a single image. The tool does not export JPG for the CNIC sheet.
  - Layouts: centered stacked, side-by-side, dual copy, quad copy, Pakistani grid. Dual and quad are fixed 2/4 sets; the Pakistani grid repeats as many rows as fit the page.
  - Phone photo: no automatic crop, straighten, or boundary detection; crop in the phone editor first. The tool fits the whole image into the frame, which can stretch a non-standard aspect ratio.
  - Watermark: visible purpose text drawn into the sheet; it is off by default, can be removed by turning it off, and discourages casual reuse but does not prevent copying.
  - Other cards: any ID-1-proportioned card can be placed in the frames, including a driving licence or bank card; check the printed size against the real card.
  - Privacy: the tool does not upload files; the site loads analytics and ads.
  - Not affiliated with NADRA; use only with lawful authority.
- Image alt text:
  - Front thumbnail: `Selected front side of the ID card`
  - Back thumbnail: `Selected back side of the ID card`
  - Preview: `Preview of the {paper size} sheet with the front and back of the ID card`
  - Sample: `Sample ID card front used for the demo`
- FAQ:
  1. `How do I print CNIC front and back on one A4 page?` — `Upload a photo or scan of each side, keep the Centered stacked layout and A4 paper, then choose Print, Download PDF or Download PNG. The sheet places both sides in card-sized frames.`
  2. `What is the correct CNIC size?` — `A Pakistani CNIC uses the ID-1 card format, 85.60 x 53.98 mm. This tool draws each card at about 85 x 53 mm on an A4 page at 150 DPI. Print at 100% scale and check the result with a ruler before you submit it.`
  3. `Can I print 2 or 4 copies on one sheet?` — `Yes. Choose Dual copy for two sets or Quad copy for four sets. The Pakistani grid layout fills the page with repeated rows and exports a two-page PDF.`
  4. `Can I add a watermark?` — `Yes. Turn on the watermark, choose a preset such as FOR BANK ACCOUNT VERIFICATION ONLY, and set the opacity. The text is drawn onto the sheet before export.`
  5. `Does the tool straighten or crop my photo?` — `No. It fits the whole image into a fixed card frame, so a photo taken at an angle or with extra background is not straightened or cropped. Crop the photo in your phone editor first for a cleaner copy.`
  6. `Does the CNIC tool work offline?` — `Uploading, layout, filters and PNG export run in your browser once the page has loaded. PDF export loads jsPDF from cdnjs, so that one feature needs a network connection.`
  7. `Are my CNIC photos uploaded?` — `No. The images are read and drawn into a canvas in your browser and are not sent to a server by the tool. The site loads Google Analytics and third-party ads; see the privacy policy.`
  8. `Can I merge CNIC front and back into one image?` — `Yes. The sheet is a single image, so Download PNG gives you one file with both sides. Use Download PDF if the form asks for a PDF.`
  9. `Can I print a CNIC copy on my phone?` — `Yes, in a mobile browser. Save the PDF or PNG and print it from your phone, or send the file to a print shop. Check the scale before printing.`
  10. `Is this an official NADRA tool?` — `No. Zaibi Tools is not affiliated with NADRA or any government office. It is an independent browser tool for arranging images you already have.`
  11. `Can I use a driving licence or another ID card?` — `The layout uses the ID-1 card proportion, so it also works for driving licences, bank cards and many student or employee cards. Check the printed size against the real card.`
  12. `Why is my printed CNIC the wrong size?` — `The usual cause is a printer setting such as "fit to page" or a reduced scale. Print at 100% and measure the card with a ruler; the sheet is drawn at about 85 x 53 mm at 150 DPI.`
  13. `Does the tool add a watermark by default?` — `No. The watermark is off by default. Turn it on when you want a visible purpose label, and turn it off before export if you do not want one.`

Privacy (`/privacy`):
- Title: `Privacy Policy | Zaibi Tools` (28)
- Description: `How Zaibi Tools handles data: your chosen files are processed in the browser and are not uploaded. The site uses analytics and third-party ads.` (147)
- H1: `Privacy Policy`
- Update the theme localStorage bullet: remove it, because no theme preference is stored after this task.
- Keep the analytics, ads, hosting logs, jsPDF CDN, children, changes, and contact sections. Confirm the `privacy@zaibitools.com` mailbox exists before publishing (see DECISIONS).

Terms (`/terms`):
- Title: `Terms of Use | Zaibi Tools` (25)
- Description: `Terms for using Zaibi Tools, the free browser-based image compressor and CNIC print tool.` (94)
- H1: `Terms of Use`
- Keep the existing terms, but remove "proprietary" if the tool is presented as free to use, and add "not affiliated with NADRA".

Home FAQ:
1. `Are the tools free?` — `Yes. Both tools are free and do not require an account.`
2. `Do my files get uploaded?` — `No. The tools process files in your browser and do not upload them. The site loads Google Analytics and third-party ads; see the privacy policy.`
3. `Can I use the CNIC tool for any ID card?` — `The layout is built around the ID-1 card size used by CNICs and many bank, licence and student cards. Check the printed size before submitting an official copy.`
4. `What image sizes can I compress to?` — `You can enter a target from 1 to 10,240 KB. 20 KB, 50 KB and 100 KB are common limits on job, visa and exam forms.`
5. `Does the CNIC tool print at the real card size?` — `The card frames are drawn at about 85 x 53 mm on A4 at 150 DPI. Print at 100% scale and check with a ruler; do not use "fit to page".`

##### C3.3 Claims to fix or remove

| Current claim | Location | Action |
| --- | --- | --- |
| "malicious payload scanner", "strict MIME header validation and binary buffer inspection" | `SecurityModal.tsx:52-56` | Remove. Replace with "Only image files are accepted and decoded locally by your browser." |
| HEIC support | `ImageOptTool.tsx:335`, `IMAGE_FAQ_ITEMS` | Remove HEIC from the copy and FAQ. |
| AVIF export | `ImageOptTool.tsx:204`, `FORMAT_LABELS`, `initialData.ts`, metadata | Remove AVIF from the export choices and all "AVIF export" copy. AVIF may still be accepted as an input if the browser can decode it, but the output is JPG, PNG or WebP. This also fixes the mislabeled `.avif` file (I-04). |
| "up to 80%", "without quality loss" | metadata, hero, initialData | Replace with "smaller files, depending on the image" and "lower quality/resolution to reach the target". No percentage without a benchmark. |
| "Batch multi-threaded" | `initialData.ts:12` | Replace with "Batch selection, processed one image at a time". |
| "Automated boundary alignment and aspect ratio lock" | `initialData.ts:28`, FAQ | Remove. Say the image is fitted into a fixed card frame. |
| "300 DPI" / "true-size" | `HomeHub.tsx:21`, `CnicOptTool.tsx:571`, FAQ, schema, OG | Use 150 DPI and "about 85 x 53 mm". |
| "Anti-fraud / anti-photocopy watermark" | hero, initialData, FAQ | Use "visible purpose watermark"; it discourages casual reuse but does not prevent copying. |
| "max 25MB per file" | `ImageOptTool.tsx:335` | Remove (no size check exists). |
| "All Systems Active" | `Header.tsx:74-80` | Remove. It is not wired to `/api/health`. |
| "Enterprise", "Proprietary", "Portal Enterprise Suite" | Header, Footer, initialData | Remove. The tools are free. |
| "Job sheet" | HomeHub | Replace with "Overview" or "Print sheet". |
| "Files never leave your device" | Home, footer, modal, FAQ | Replace with "The tool does not upload your files. The site loads Google Analytics and third-party ads." |
| "SSL Secure" | Footer | Remove. |
| "Official Use Only" | CNIC hero | Remove. |
| "1:1 print calibration" | Home | Replace with "A4 layout at 150 DPI". |
| `stripExif` and `lossless` toggles | `ImageOptTool.tsx:262-288` | Remove both controls. Canvas always strips EXIF; lossless is ignored. |
| Sample CNIC with a real-looking name/ID | `CnicOptTool.tsx:122-190` | Replace with clearly fictional "SAMPLE" text and `00000-0000000-0`; label it as a sample. |

##### C3.4 Technical SEO

- `app/sitemap.ts`: new URLs only; fixed `lastModified` dates (no `new Date()` per request); include home, both tools, privacy, terms.
- `app/robots.ts`: allow `/`, disallow `/api/`, sitemap URL. Keep the existing file.
- Canonical on every page, including home, privacy, terms.
- Open Graph + Twitter metadata per page; file-based OG images for home and each tool; light OG design; no 300 DPI/80% claims.
- JSON-LD: `WebApplication` (or `SoftwareApplication`) per tool with name, URL, applicationCategory, operatingSystem, browserRequirements, `offers.price: 0`; `BreadcrumbList`; `FAQPage` on pages with FAQ (note: no Google FAQ rich result since May 2026; keep it for semantic completeness and other engines); Organization/WebSite on home. Do not add fake ratings/reviews.
- Escape `<` in `JSON.stringify` inside `JsonLd` (`\\u003c`) to prevent script breakout.
- Semantic HTML: `header`, `nav` with `aria-label`, `main`, `section` with `aria-labelledby`, `footer`; one H1; H2/H3 in order; descriptive link text; `lang="en"`.
- Add a 3-4 step "How to use" section on each tool page and links between the two tools.
- Images: keep `<img>` for data URLs, but always give an explicit width/height or an aspect-ratio container; lazy-load below-fold images; descriptive alt text.
- Internal links: Header/Footer to both tools; tool-to-tool links; privacy link from each tool; no fake social links.
- Add "Zaibi Tools is not affiliated with NADRA" on the CNIC page and in the terms.

#### C3.5 Long-tail keyword map

How the long tail is targeted:
- One page per job, not one page per KB limit. Do not create `/compress-image-to-20kb`, `/compress-image-to-50kb` and similar thin doorway pages. They split authority, duplicate the same tool, and risk being treated as low-value pages. Put each long-tail variant in an H2/H3/FAQ on the main tool page.
- Primary keyword placement: title, H1, intro, one H2, one FAQ, and an internal link where natural. Long-tail variants go in H3s, FAQ questions, and short answer-first paragraphs. Use the exact phrase once; use natural variants elsewhere.
- Answer first: under each long-tail H2/H3, answer the question in the first 40-60 words, then add detail. This is readable for users and eligible for snippets.
- No keyword stuffing: no repeated lists, no city-name spam, no "Pakistan" in every sentence, no `meta keywords` tag (Google ignores it).
- Truthful coverage: never target a claim the engine cannot support. If the answer is "not supported", say so and offer the supported path instead.
- Internal links use descriptive anchors: "compress an image to 20KB", "print CNIC front and back on one A4 page", "convert PNG to WebP". Never "click here".
- Add `id` attributes and `scroll-mt-24` to the target sections so home-page links land below the sticky header.
- After deploy, use Search Console queries for 4-6 weeks to see which long-tail variants actually earn impressions. Add or merge sections based on real data, not guesses. No search volumes are claimed here.

Image tool long-tail clusters:

| Cluster | Representative queries (observed or natural variants) | Intent | Where it goes |
| --- | --- | --- | --- |
| KB limits | compress image to 20kb online free; compress jpg to 20kb; compress image to 50kb free online; compress image to 100kb; compress image to 100kb for passport size; image compressor 20kb to 50kb; compress image to 200kb; compress image to 1mb | Transactional, hard upload limit | H2 `Compress a JPG to 20KB, 50KB or 100KB`; H3s for 20/50/100 KB and 200 KB/1 MB; FAQ 1-2 |
| PNG | compress png to 20kb; png compressor; reduce png file size | Transactional, but PNG is lossless here | H2 `Compress a PNG to 20KB`; H3 `Why PNG ignores the target size`; H3 `Convert PNG to JPG or WebP`; FAQ 8 |
| Quality | compress image to 20kb without losing quality; compress image without losing quality | Transactional with a quality worry | FAQ 9; comparison-slider helper text. Do not promise lossless output. |
| Formats | convert png to webp; webp to jpg; jpg to webp; webp converter bulk | Transactional conversion | H2 `Convert PNG to WebP or WebP to JPG`; H3s for each direction; FAQ 10 |
| Batch | bulk image compressor; compress multiple images; batch image compressor | Transactional, quantity | H2 `Compress several images at once`; FAQ 11 |
| Forms | compress image for job application; compress image for visa; compress image for exam form; photo size reducer for government form | Transactional, deadline-driven | H2 `Compress an image for a job, visa or exam form`; body copy |
| Presets | passport photo size in pixels; passport photo 600x600; instagram 1080x1080; linkedin banner size; resize image to 20kb 600x800 | Mixed: preset or specific dimensions | H2 `Resize for Instagram and passport photos`; H3s for each preset; FAQ 7 and 12. State that free 600x800 is not available. |
| Privacy | image compressor without upload; compress image offline; private image compressor | Trust-driven | H2 `Where your files go`; FAQ 6 |
| Format limits | convert heic to jpg; avif converter; compress png to exact kb | Transactional, unsupported | Do not target as a capability. Explain the supported formats in the FAQ or body if it helps. |

CNIC tool long-tail clusters:

| Cluster | Representative queries (observed or natural variants) | Intent | Where it goes |
| --- | --- | --- | --- |
| One page | cnic front and back in one page; cnic front and back merge online; cnic front and back print online; print both sides of id card on one page | Transactional | H1 and H2 `How to print CNIC front and back on A4`; FAQ 1 |
| Size | cnic photocopy size; cnic size in inches; cnic size in cm; cnic size in mm; cnic size in pixels; cnic card size | Informational plus transactional | H2 `CNIC photocopy size in mm, cm and inches`; H3s for pixels and print scale; FAQ 2 |
| PDF / image | cnic front and back pdf; cnic copy pdf; cnic photocopy pdf; merge cnic front and back into one image | Transactional | H2 `CNIC front and back on one page as PDF`; H3 `Merge front and back into one PNG`; FAQ 8 |
| Home printing | print cnic on a4 at home; cnic print a4; cnic photocopy on printer; cnic print scale | Transactional | H2 `Print CNIC on A4 at home`; FAQ 12 |
| Copies | cnic 2 copies one page; cnic 4 copies one page; cnic multiple copies; cnic grid print | Transactional | H2 `Print 2 or 4 copies on one sheet`; H3s for dual, quad, grid |
| Purpose | cnic copy for bank account; cnic for visa; cnic for job; cnic watermark | Transactional with an institution | H2 `CNIC copy for a bank, visa or job form`; H3 watermark presets; FAQ 4 and 13 |
| No software | cnic photocopy without photoshop; cnic copy in ms word alternative; cnic photocopy maker; cnic photocopy online free | Transactional, tool-seeking | H2 `CNIC photocopy without Photoshop or Word`; body copy |
| Phone | cnic photocopy on phone; cnic print from mobile; nadra cnic photocopy online | Transactional, mobile | H2 `Use your phone`; FAQ 9 |
| Other IDs | driving licence front and back one page; id card copy; bank card copy | Transactional, adjacent | Body copy; FAQ 11 |
| Trust | is online cnic photocopy safe; cnic photocopy without watermark; is this nadra | Trust and legitimacy | H2 `Where your files go`; FAQ 10 and 13; NADRA disclaimer. Do not give legal advice. |

Home long-tail clusters:

| Cluster | Representative queries | Where it goes |
| --- | --- | --- |
| Task hub | free image compressor and cnic print; compress image and print cnic; pakistani cnic print tool; online cnic photocopy and image compressor | H1, intro, and `Popular tasks` links. Keep the home page short and send long-tail intent to the tool pages. |

Do not target (or claim) these:
- `compress PNG to 20KB` as a direct capability. PNG ignores the target; explain conversion to JPG/WebP.
- `resize to 600x800` or any free width/height input. Only presets exist.
- `HEIC converter`, `AVIF converter`, `AVIF export`. Not offered.
- `300 DPI` CNIC output. The engine is 150 DPI.
- `official NADRA`, `government approved`, `legally valid copy`. Not affiliated; no legal guarantee.
- `unlimited file size`. No explicit limit is enforced, but browser memory is the real limit.
- `batch multi-threaded`. Processing is sequential.
- `without losing quality` as a guarantee.
- Separate pages for each KB size. Use sections on the one tool page.

#### C4. File-by-file change list

| File | Action | Reason |
| --- | --- | --- |
| `app/globals.css` | Edit | Light tokens, remove dark variant/body rule, `color-scheme: light`, focus/type/spacing base, safe-area helper. |
| `app/layout.tsx` | Edit | Remove `className="dark"`; add `viewport` (`themeColor`, `colorScheme`); fix metadata copy; remove the unapproved AdSense script (pending decision). |
| `app/page.tsx` | Edit | Home metadata/canonical/JSON-LD graph. |
| `app/image-opt/page.tsx` | Rename to `app/image-compressor/page.tsx` | Keyword slug + new metadata/H1/JSON-LD. |
| `app/image-opt/opengraph-image.tsx` | Rename to `app/image-compressor/opengraph-image.tsx` | Keep the OG route with the new URL; light design. |
| `app/cnic-opt/page.tsx` | Rename to `app/cnic-photocopy/page.tsx` | Keyword slug + new metadata/H1/JSON-LD. |
| `app/cnic-opt/opengraph-image.tsx` | Rename to `app/cnic-photocopy/opengraph-image.tsx` | Keep the OG route with the new URL; light design. |
| `app/sitemap.ts` | Edit | New URLs, fixed dates. |
| `app/robots.ts` | Keep | Already correct; verify. |
| `app/opengraph-image.tsx` | Edit | Light OG card, corrected claims. |
| `app/icon.svg` | Edit | Light background, same P mark. |
| `app/not-found.tsx` | Edit | Light, H1, 44 px links, no jargon. |
| `app/error.tsx` | Edit | Light, H1, 44 px reset, accurate copy. |
| `app/privacy/page.tsx` | Edit | Remove theme localStorage; confirm claims and contact. |
| `app/terms/page.tsx` | Edit | Remove "proprietary" if free, add NADRA disclaimer. |
| `components/Header.tsx` | Edit | One-row mobile header + menu, plain labels, remove theme/status, 44 px targets. |
| `components/Footer.tsx` | Edit | Light, 2-col mobile, plain links, remove Enterprise/SSL claims. |
| `components/HomeHub.tsx` | Edit | Light hero/cards/FAQ, new order, ad after cards. |
| `components/SiteShell.tsx` | Edit | Remove sticky-ad padding/import; skip link; spacing. |
| `components/SecurityModal.tsx` | Edit | Light, remove scanner claim, focus trap/Escape/restore, 44 px close. |
| `components/ThemeToggle.tsx` | Delete | Light-only site; no theme storage. |
| `components/StickyMobileAd.tsx` | Delete | Remove overlap and accidental clicks (recommended). |
| `components/AdBanner.tsx` | Edit | Reserved space, 12 px label, lazy, no sandbox, `scrolling="no"`. |
| `components/ResponsiveAd.tsx` | Edit | Prevent 250/90 hydration jump; reserve exact height. |
| `components/ImageOptTool.tsx` | Edit | Mobile order, remove toggles/AVIF/HEIC claims, responsive compare, 44 px targets, alt text, accurate copy. |
| `components/CnicOptTool.tsx` | Edit | Mobile order, responsive preview, settings `<details>`, 44 px targets, accurate copy, sample labels, alt text, print-blocked message. |
| `components/ImageOptContent.tsx` | Edit | New H2s, 4-step how-to, exact size content, internal link to CNIC. |
| `components/CnicOptContent.tsx` | Edit | New H2s, 4-step how-to, accurate size/scale, internal link to image tool. |
| `components/ContentSheet.tsx` | Edit | Light sheet, readable measure, link styles. |
| `components/FaqList.tsx` | Edit | Native `<details>`/`<summary>`, light, H3. |
| `components/LegalPage.tsx` | Edit | Light header/body, readable measure. |
| `components/CornerMarks.tsx` | Keep | Decorative; keep but use sparingly. |
| `components/JsonLd.tsx` | Edit | Escape `<` in JSON output. |
| `lib/data/initialData.ts` | Edit | All titles, descriptions, FAQ, claims, labels in one place. |
| `lib/data/ads.ts` | Keep | Same keys/units; placement changes only. |
| `lib/schema.ts` | Edit | WebApplication, breadcrumb, FAQ; remove invalid rating assumptions; new URLs. |
| `lib/ogImage.tsx` | Edit | Light card palette and corrected copy. |
| `lib/types.ts` | Edit | Remove `stripExif`/`lossless` if the controls are removed (engine does not read them). Remove `color-boost` if unused. |
| `next.config.ts` | Edit | 301 redirects from old URLs; keep headers/standalone. |
| `WORKLOG.md`, `IMPROVE.md`, `README.md`, `CLAUDE.md`, `AGENTS.md` | Edit | Docs, backlog, and dark-mode rule updates. |
| `.open-next/*` | Do not touch | Build output is tracked by mistake; see I-17. |

#### C5. Risks and mitigation

| Risk | Mitigation |
| --- | --- |
| Dirty tree / unrelated staged work | Stop before branching. Preserve the existing staged work in its own branch/PR (or owner-approved stash), exclude `.open-next`, and start each redesign branch from a clean `main`. Never edit on `main`. |
| Unapproved AdSense script | Remove it, or get explicit approval and document it. Do not commit it silently with the redesign. |
| Broken old URLs / lost rankings | 301 via `statusCode: 301`; verify with `curl -sI` in preview; keep redirects indefinitely; update sitemap/canonical/internal links in the same PR; resubmit sitemap; watch Search Console. `/cnic-opt` currently ranks #2 on DuckDuckGo, so expect a possible temporary dip. |
| Next returns 308 instead of 301 | Use `statusCode: 301`, not `permanent: true`. If OpenNext does not honor it, fall back to a route-level `permanentRedirect` and document the actual code. |
| Ad layout shift | Reserve exact height (label + unit + gap), render placeholder at the same height, lazy-load below the fold, no sticky bar, fixed iframe dimensions. Measure CLS. |
| Ad iframe same-origin access | The no-sandbox `srcDoc` iframe is same-origin and could read page DOM. Do not claim the ads cannot see the page. Keep file processing local, and note this as a follow-up security decision. Do not change the sandbox rule without approval. |
| GA literal script | Keep it exactly as a literal script in `layout.tsx`; do not move it to `next/script` or a package. |
| OpenNext / Workers build | Keep `build` as `next build` with the DNS flags, `output: "standalone"`, Worker name, and assets binding. Run `npm run build` and `npm run preview`; check the Worker build after merge. |
| Light-only contrast | Use the measured palette; do not use gold for small text on paper-3 without checking; focus ring 3:1; test with a contrast checker. |
| iOS Safari / Android Chrome | 16 px inputs, 44 px targets, `accept="image/*"`, no hover-only controls, test Canvas memory with large images, test print popup blocking and PDF CDN. |
| Long-tail doorway pages or keyword stuffing | Do not create per-size pages; use H2/H3/FAQ sections on the one tool page. Keep one primary keyword per page, use each exact long-tail phrase once, and review the rendered copy for repetition before merge. |
| FAQ/SoftwareApplication rich results | Do not promise rich results: FAQ rich results were removed in May 2026, and SoftwareApplication needs a legitimate rating/review. Keep valid markup for semantics only. |
| Sitemap `lastmod` noise | Use fixed dates, not `new Date()` per request. |
| Contact email may not exist | Confirm `privacy@zaibitools.com` before publishing; otherwise use a verified address or remove the contact claim. |
| `color-scheme: light` changes form controls | Test selects, checkboxes, range inputs, and the print preview on both platforms. |

#### C6. Test plan

Commands:

```bash
npm run typecheck
npm run lint          # same command
npm run build
npm run preview       # required for next.config.ts/redirect changes
git diff --check
```

Manual checks:

- Widths: 320, 375, 414, 768, 1024, 1440. At each width, run `document.documentElement.scrollWidth <= window.innerWidth` and confirm no horizontal scroll.
- Tap targets: list every `a`, `button`, `input`, `select`, `summary`; confirm at least 44x44 CSS px (or adequate spacing for inline links).
- Text: no visible text below 12 px; body 16 px; inputs 16 px.
- Image tool end to end: drag/drop and picker; demo sample; JPG/PNG/WebP; target 20/50/100 KB; preset; compare slider with mouse, touch, and keyboard; download; reset; error path for a non-image file.
- CNIC tool end to end: sample; front/back upload; every layout; every filter; every paper size; scale; watermark on/off and opacity; preview; Print; PDF; PNG; popup-blocked message.
- Header/menu: open, close, Escape, outside click, route change; focus returns to the menu button.
- Security modal: open from footer, Escape, backdrop, focus trap, focus restore.
- Keyboard: skip link, tab order, visible focus, no keyboard traps.
- Ads: each unit renders in its own iframe; no `sandbox`; reserved height; no overlap with buttons; lazy below the fold; no CLS jump; no new ad scripts.
- Network: confirm no upload of selected files (only analytics/ad requests); no console errors or unhandled rejections.
- `/api/health` returns healthy.
- Redirects: `curl -sI http://localhost:8787/image-opt` -> `301` + `location: /image-compressor`; same for `/cnic-opt` -> `/cnic-photocopy`. Test with and without a trailing slash.
- `curl -s http://localhost:8787/sitemap.xml` and `/robots.txt`; confirm new URLs, no old URLs.
- Canonical: inspect each page's `<link rel="canonical">` and OG/Twitter tags.
- Long-tail coverage: for every row in C3.5, confirm a matching H2/H3/FAQ exists and the answer is true. Each exact phrase should appear at most twice on the page (for example once in a heading and once in an FAQ). Confirm no unsupported capability is claimed, and that every home `Popular tasks` link resolves to the correct section with `scroll-mt-24`.
- Duplicate intent: confirm there is no separate page competing for the same KB or CNIC-copy query. One URL per job.
- JSON-LD: Rich Results Test or `https://validator.schema.org/`; expect valid JSON, no fake ratings; note that FAQ/SoftwareApplication may not show a rich result.
- No dark mode: `grep -rn "dark:\|className=\"dark\"\|optipack-theme\|@custom-variant dark" app components lib` returns nothing. Emulate `prefers-color-scheme: dark` in DevTools and confirm the site does not change.
- Lighthouse mobile on `/`, `/image-compressor`, `/cnic-photocopy`, `/privacy`, `/terms`: Performance, Accessibility, Best Practices, SEO, and LCP/CLS/INP. Target 90+ for Accessibility, Best Practices and SEO. Report actual numbers. Local Lighthouse is **NOT RUN** in this environment because Chrome/Lighthouse are not installed; use PageSpeed Insights on the deployed URL after merge, or get approval to run `npx lighthouse` transiently.

Never report a check as passed unless it was run. Record the exact command/output in `WORKLOG.md`.

#### C7. Work split (one branch per step)

1. `feature/light-theme-tokens` — light palette, remove dark mode, delete `ThemeToggle`, light OG/icon, `color-scheme`, focus/type tokens. Checks: typecheck, build.
2. `feature/mobile-first-layout` — Header, menu, SiteShell, Footer, HomeHub, SecurityModal, 404/error, ad placement/space, delete sticky ad. Checks: typecheck, build, manual 320/375/768/1440.
3. `feature/mobile-first-image-tool` — Image tool order, responsive compare, remove toggles/AVIF/HEIC/25MB claims, 44 px targets, alt text, image content/how-to. Checks: typecheck, build, full image flow.
4. `feature/mobile-first-cnic-tool` — CNIC tool order, responsive preview, settings `<details>`, accurate size/watermark copy, sample labels, 44 px targets, alt text, print/PDF/PNG flow. Checks: typecheck, build, full CNIC flow.
5. `feature/seo-pages-and-content` — rename routes, 301 redirects, metadata, canonical, sitemap/internal links, copy/FAQ, long-tail H2/H3/FAQ map, JSON-LD URLs, Header/Footer labels. Checks: typecheck, build, preview, redirects, sitemap, canonical, long-tail coverage audit.
6. `feature/seo-technical` — sitemap dates, robots, OG images, WebApplication/Breadcrumb/FAQ schema, JsonLd escaping, Twitter metadata, final metadata audit. Checks: typecheck, build, preview, Rich Results Test.
7. `docs/update-after-redesign` — README, CLAUDE.md, AGENTS.md (light-only rule, URLs, commands), WORKLOG/IMPROVE. Checks: `git diff --check`; docs fact-check.

Each branch: update `WORKLOG.md` to IN PROGRESS, implement only that step, run checks, update `IMPROVE.md` (I-01, I-02, I-03, I-04, I-05, I-06, I-11, I-12, I-13, I-16, I-18, I-19, I-20, I-26, I-27 as applicable), commit `type: summary`, push, open a PR with 375 px and 1280 px screenshots, and wait for approval before merge.

#### C8. DECISIONS for the owner

1. **URLs and labels.** Recommended: `/image-compressor` + "Image Compressor"; `/cnic-photocopy` + "CNIC Photocopy"; 301 from the old URLs. Alternative: keep `/image-opt` and `/cnic-opt` to protect the current ranking. Approve one.
2. **Visual style.** Recommended: keep the document / print-sheet identity (thin rules, mono labels, white sheets, small corner marks) but light, bright, and plain. Alternative: a completely plain utility style with no print marks. Approve one.
3. **"optimation".** It is not an English word. Recommended: treat it as a typo and use "optimization" everywhere. Confirm if it is an intentional brand spelling.
4. **`stripExif` and `lossless` toggles.** Recommended: remove both. Canvas re-encoding always strips EXIF, and `lossless` is ignored by the engine. Alternative: implement them (needs engine work and a quality test).
5. **Ad density on mobile.** Recommended: remove the sticky 320x50 bar; one unit on mobile, up to two on desktop; keep the existing Adsterra iframes/keys. Alternative: keep the sticky bar but make it dismissible and reserve 66 px. Approve one.
6. **Internal names.** Recommended: keep the Worker name `optipack-portal`, the package name, and the internal CSS keyframe names; remove the `optipack-theme` localStorage key because it disappears with the toggle. Do not rename the Worker. Confirm.
7. **Uncommitted staged SEO work (blocker).** Approve preserving it as its own checkpoint branch/PR before the redesign branches, or tell me to stash/leave it. I will not commit or discard it without your answer.
8. **Unstaged AdSense script (blocker).** Recommended: remove it (duplicate ad network, unapproved, CWV/consent risk). Alternative: approve it, document it, and test it; I will not include it silently.
9. **AVIF export.** Recommended: remove AVIF from the export options and copy (current fallback writes WebP bytes with an `.avif` name). Alternative: change the download extension to `.webp` or add a real AVIF encoder (needs approval/engine work).
10. **DPI.** Recommended: keep the engine and state 150 DPI / about 85 x 53 mm. Alternative: render at 300 DPI (larger files, slower previews, engine change).
11. **Contact email.** Confirm that `privacy@zaibitools.com` exists. If not, give me the correct address or I will remove the contact claim.
12. **Lighthouse.** Approve a transient `npx --yes lighthouse` run (no `package.json` change) or accept PageSpeed Insights on the deployed URL after merge. Local Lighthouse is otherwise NOT RUN.
13. **Dedicated long-tail pages.** Recommended: no separate pages for each KB size or CNIC copy variant; use the H2/H3/FAQ map in C3.5 on `/image-compressor` and `/cnic-photocopy`. Alternative: per-size URLs such as `/compress-image-to-20kb` (not recommended; thin, duplicate, doorway-page risk).

### Approval request

Phase 1 stops here. No app file, no branch with code changes, and no commit has been made. The only file changed is this `WORKLOG.md` entry, written on the current dirty `main` working tree at your request. Reply with your answers to the 13 DECISIONS above (especially 1, 5, 7, 8, and 13) and written approval to start Phase 2. I will then create the first branch from a clean `main` and follow the split in C7.

---

## 2026-10-29 — Add project guide docs

Status: TESTED
Branch: `docs/add-project-guides`

Goal:
- Add a durable rules file, a project log, and a prioritized backlog.
- Refresh `CLAUDE.md` so it points to the rules and stops saying deployment is manual.

Plan:
- Base the docs on `main` in a clean worktree so the change is docs-only.
- Create `AGENTS.md`, `WORKLOG.md`, and `IMPROVE.md`; replace `CLAUDE.md`.
- Fact-check every command, path, and claim against `main`.
- Commit only the four docs, push the branch, and open a PR. Do not merge.

What changed:
- Added `AGENTS.md` with the workflow, branching, testing, docs, conventions, safety, and WORKLOG rules.
- Added `WORKLOG.md` with the project snapshot, this entry, and an empty deployment log.
- Added `IMPROVE.md` with a P1/P2/P3 backlog based on the current `main` code.
- Replaced `CLAUDE.md` with a short pointer to `AGENTS.md` plus commands and technical gotchas.

Tests run:
- Docs-only change. No `typecheck`, `build`, or `preview` was run; no application code or config changed.
- Fact-check against `main` source: commands, pages, versions, config, analytics, ads, and known limitations.
- `git diff --check` — PASS.
- Diff scope check — PASS: only `AGENTS.md`, `CLAUDE.md`, `IMPROVE.md`, and `WORKLOG.md` changed.

Not tested:
- Browser behavior, manual tool flows, ads, and deployment. This task does not change them.
- Cloudflare Workers Builds settings cannot be checked from the repository. Confirm in the dashboard.

Docs updated:
- `AGENTS.md`, `WORKLOG.md`, `IMPROVE.md`, `CLAUDE.md`.

Commit/PR:
- Docs commit: `b07a513` — `docs: add AGENTS, IMPROVE, WORKLOG and refresh CLAUDE`.
- PR to `main`: https://github.com/asad-bukhari/photoshop-opt-website/pull/1. Do not merge without approval.

Follow-ups:
- Confirm in the Cloudflare dashboard that a merge to `main` triggers a Workers Build, then record it in the deployment log.
- Fix the stale "manual deployment" section in `README.md`.
- Review the P1 items in `IMPROVE.md` and decide the marked `DECISION` items.

---

## Project state snapshot

Snapshot date: 2026-10-29 (branch base: `main` at `da3222a`).

### Runtime and versions

| Item | Value |
| --- | --- |
| App package | `optipack-portal` v3.0.0 |
| Tool labels | Image Compressor; CNIC Photocopy |
| Next.js | `^16.4.3` (App Router) |
| React | `^19.1.0` |
| Tailwind CSS | `^4.1.14` |
| TypeScript | `~5.8.3`, strict |
| Icons | `lucide-react` `^0.546.0` |
| Cloudflare adapter | `@opennextjs/cloudflare` `^1.20.14` |
| Wrangler | `^4.148.0` (installed 4.155.0) |
| Output mode | `standalone` in `next.config.ts` |

### Pages and routes on `main`

| Route | Purpose |
| --- | --- |
| `/` | Landing page with tool cards, popular tasks and FAQ |
| `/image-compressor` | Image compressor and long-tail content |
| `/cnic-photocopy` | CNIC photocopy tool and long-tail content |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |
| `/sitemap.xml` | Sitemap |
| `/api/health` | Health check (`GET`) |

`/image-opt` and `/cnic-opt` return `301` to the new slugs. `app/error.tsx` and `app/not-found.tsx` are error/404 boundaries. There is still no `/robots.txt` or Open Graph image route; see `IMPROVE.md`.

### Hosting and analytics

- Cloudflare Worker `optipack-portal`, `nodejs_compat`, compatibility date `2026-09-08`.
- Assets binding `ASSETS` points at `.open-next/assets`.
- Live domain: https://zaibitools.com. Fallback: https://optipack-portal.asadbukhari65813.workers.dev.
- GA4 measurement ID: `G-3QKCPR8SR3`, loaded as literal scripts in `app/layout.tsx`.
- No GitHub Actions workflow exists in the repository.

### Ads

- Network: Adsterra via `lib/data/ads.ts`.
- Units: 300x250 medium rectangle and 728x90 leaderboard, selected responsively.
- Each unit renders in an isolated `srcDoc` iframe with no `sandbox` attribute.
- Ad density: one responsive unit per page, placed after the tool result and before the long-tail content. The sticky mobile bar was removed.

### Verification status

- No test framework or automated test suite.
- Available checks: `npm run typecheck` / `npm run lint` (same command), `npm run build`, `npm run preview`, and manual browser checks.
- The 2026-10-30 deploy is verified: the live site serves the new routes and titles.
- `npm run preview` currently fails when OpenNext checks the Next.js version; see I-30 in `IMPROVE.md`.
- The repository currently tracks 89 `.open-next` build-output files. See `IMPROVE.md`.

---

## Deployment verification log

| Date | Commit | Environment | Result | Notes |
| --- | --- | --- | --- | --- |
| 2026-10-29 | `f83c496` | production | UNVERIFIED | PR #2 merged. Live HTML still had `<html class="dark">` about 15 minutes later. The Cloudflare dashboard could not be checked. |
| 2026-10-29 | `7a9f8e2` | production | UNVERIFIED | PR #3 merged. Live HTML still had `<html class="dark">` at 10:09 UTC. Workers Builds auto-deploy is not confirmed. |
| 2026-10-29 | `704a288` | production | UNVERIFIED | PR #6 merged. At 15:29 UTC the live site still served the old HTML; `/image-compressor` returned 404. No Workers Build was observed. The owner deploy is still pending. |
| 2026-10-29 | `0dde39f` | production | UNVERIFIED | PR #7 merged. At 15:29 UTC `/image-opt` still returned 200, `/image-compressor` 404, the title was still the old one, and `/sitemap.xml` still used a per-request `lastmod`. No Workers Build was observed. Any deploy must also address I-30. |
| 2026-10-30 | `6530c0e` | production | DEPLOYED | PR #9 (Next.js 16) merged at 03:54 UTC. The owner approved `npm run deploy` at 04:47 UTC; Worker version `85a6c83d-7957-4140-a3d0-59ebce7f285b`. Live title updated; `/`, `/image-compressor`, `/cnic-photocopy`, `/privacy`, `/terms`, `/sitemap.xml` and `/api/health` return 200; `/image-opt` and `/cnic-opt` return 301; the sitemap lists the new URLs. |
