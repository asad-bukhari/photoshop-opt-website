# CLAUDE.md

## Public release boundary

Always run scripts/static-pages.mjs after OpenNext builds and before preview or upload. The public Worker needs no compiled environment values. Verify the generated environment module exports only empty objects and scan the final dry-run package without logging credentials.

The owner-approved account-only activation follows docs/account-only-operations.md, with the actual production DB in Wrangler and tracked runtime ZAIBI_AUTH_MODE=production plus PRODUCTION_AUTH_ENABLED=true. Activation still requires all secret bindings and deployed version verification. See docs/production-launch.md for launch gates. The preparation candidate allows the exact HTTPS production auth origin only with the explicit PRODUCTION_AUTH_ENABLED=true runtime flag and full auth bindings; keep the tracked flag deliberate; disable on rollback or failed configuration, and verify the approved disclosures, analytics/logging, D1 and Google requirements. Do not deploy the candidate database binding or enable accounts until the approved auth-only release gates pass. No checkout/webhooks in production until an independent billing release. Pro pages are previews without editor links or active offers. The static /pricing page may show planned prices and /refund-policy may describe the planned Paddle process, but neither may enable checkout or imply that Pro is available. The local D1 binding is scoped to the local Wrangler environment. Use NEXT_DEV_WRANGLER_ENV=local for local account development. Never deploy that environment. See README.md for local setup.

## Billing revocations

An explicit entitlement.revokedAt belongs to the user, subscription and plan. Preserve that timestamp during all webhook reconciliation, including inactive periods, retries and renewals. Only update the corresponding paid dates when a valid period returns. Clearing a revocation still requires an active paid period for access. Keep duplicate delivery and lifecycle regression coverage in lib/billing/billing.test.ts.

## Bulk image processing

Keep the static Pro guide at `/bulk-image-processor` separate from the dynamic `/account/bulk-image-processor` workspace. Check Pro access on entry and before each run via `/api/pro/access`. Access checks cannot retract code already delivered to a browser. Keep source files, names, settings, Canvas work and ZIP generation local. Use `lib/utils/bulkImage.ts` for validation and geometry and `lib/utils/bulkImageCanvas.ts` for processing and lazy ZIP export. Keep the free compressor and KB pages independent of these limits and checks.

## Public page delivery

The 15 original tools remain free. Bulk PDF Generator is a Pro registry entry with a static public guide at /bulk-pdf-generator. Keep /account/bulk-pdf-generator dynamic and noindex. Check getProAccess() there and use /api/pro/access before starting a batch. No filenames, mappings, rows or documents belong in requests or logs. lib/utils/bulkCsv.ts handles parsing and names. lib/utils/bulkPdf.ts uses pdf-lib and fflate on demand. Reuse the same renderer for preview and output. Test only with synthetic data. Never ship session fixtures or a bypass.

Phase 2 uses the sandbox API only, with a local auth origin. Production billing is not enabled or implemented here. See README for setup. Billing POST actions require the configured origin and a verified Better Auth identity. The webhook verifies Paddle-Signature on unmodified bytes before parsing. D1 batch writes reconcile the latest payment and subscription separately by occurred_at. The server-created customer and original transaction must match. Never grant from query parameters, client metadata or a portal redirect. Keep webhook bodies, portal URLs and keys out of logs. No billing scripts belong in the static layout.

Keep Google authentication in the dynamic account routes and /api/auth/[...all]. Never read sessions in the public layout. Use getProAccess() from lib/auth/server.ts on the server and permit Pro operations only on status 200. Access dates in migrations/0002_access.sql are Unix milliseconds. No public route may write entitlements. Use local D1 only and follow the README setup. The placeholder binding is unsuitable for release.

Preview and deploy package prerendered pages using scripts/static-pages.mjs. Keep document navigation on native anchors. Monitor HTTP status and static asset delivery across public pages after each release. Health alone missed intermittent Worker CPU failures on PR #41.

Read `AGENTS.md` first. It is the source of truth for workflow, branching, testing, docs, safety, and intentional decisions. Use this file only as a quick technical reference.

## Tool interactions

Use ToolWorkspace and PrimaryAction for the current action. Keep required inputs visible. Invalidate generated files when inputs change and ignore stale asynchronous results. Keep browser-managed help disclosures accessible through fragment links.

## Project

`optipack-portal` (branded **Zaibi Tools**) is a Next.js 16 App Router site with fifteen 100% client-side tools: `/image-compressor`, `/image-converter`, `/crop-rotate-image`, `/photo-signature-resizer`, `/jpg-to-pdf`, `/merge-pdf`, `/split-pdf`, `/photo-to-scanned-pdf`, `/pdf-to-jpg`, `/passport-photo-maker` `/cnic-photocopy`, `/fpsc-photo-maker`, `/increase-image-size`, `/signature-background-remover` and `/gps-photo-stamp`. It runs as a Cloudflare Worker through OpenNext. User files never leave the browser.

Live: https://zaibitools.com (fallback: https://optipack-portal.asadbukhari65813.workers.dev)

## Commands

```bash
npm install
npm run dev          # Next dev server (localhost:3000)
npm run typecheck    # tsc --noEmit
npm run lint         # same as typecheck
npm run test         # vitest run
npm run build        # next build (with the required NODE_OPTIONS prefix)
npm run preview      # OpenNext build + wrangler dev
npm run deploy       # manual fallback only
```

Vitest covers helpers, access decisions, the mocked Pro access route and local billing state (`npm run test`, config in `vitest.config.mts`). Use synthetic data for local D1 and browser checks. Record provider tests separately. Use `npm run dev` for changed routes, then `typecheck`, `test`, `build`, `preview`, and the manual checklist in `AGENTS.md`. Never claim a check passed unless it was run. The owner performs the final production deploy.

## Technical gotchas

- **Build recursion:** `package.json` `build` must run `next build` (currently prefixed with the DNS flags). `opennextjs-cloudflare build` calls the package `build` script, so pointing `build` at OpenNext recurses forever.
- **DNS/IPv6:** keep `NODE_OPTIONS="--dns-result-order=ipv4first --no-network-family-autoselection"` on `build`, `preview`, and `deploy`. The environment prefers IPv6 but has no route, which hangs font fetches.
- **Output:** `next.config.ts` uses `output: "standalone"` for OpenNext. Do not remove it.
- **Deploy auth:** Wrangler reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from a gitignored `.env`. Never print or commit them.
- **AVIF fallback:** `lib/utils/imageOptimizer.ts` maps `avif` to `image/webp`; browser AVIF encoding is unreliable.
- **EXIF:** Canvas re-encoding drops EXIF automatically; there is no separate strip-EXIF control.
- **jsPDF:** loaded at runtime from cdnjs in `components/CnicOptTool.tsx`; PDF export needs network access.
- **No ads:** all advertising was removed on 2026-12-15, including the ad components, ad data, banner iframes, Popunder and Social Bar scripts. Do not reintroduce advertising without owner approval.
- **Analytics:** GA4 `G-3QKCPR8SR3` and Ahrefs Analytics `nYIfq1Sq01WsE2PF+Z6tzw` are literal scripts in `app/layout.tsx`. The Ahrefs tag sits in `<head>` so it appears in the raw server HTML on every route; keep it there.
- **Tool registry:** `lib/data/tools.ts` drives the header, footer, home hub, sitemap, related tools and JSON-LD. Add a tool as one registry entry plus one page; do not hard-code nav links. `kind: 'landing'` keeps KB-target pages out of the navigation while leaving them in the sitemap; use `getNavTools()` for nav.
- **Crop/rotate:** `lib/utils/cropRect.ts` is shared with the scan tool; `lib/utils/cropRotate.ts` caps the preview but exports at source crop resolution. Rotation is 90-degree steps only.
- **Image converter:** `lib/utils/imageConvert.ts` re-encodes through Canvas; JPG fills white, PNG/WebP keep transparency. `useObjectUrl` now accepts a Blob for result previews.
- **Object URLs:** create and revoke them through `lib/utils/objectUrls.ts`. Use `lib/hooks/useObjectUrl.ts` for previews; `ImageOptTool` owns the original comparison URLs and revokes them on reset/unmount.
- **Shared tool parts:** `components/tool/` holds `ToolPage`, `ToolHero`, `FileDropzone`, `HowToSteps`, `ToolFaq`, `RelatedTools`, `ResultActions` and `ToolIcon` for new tools.
- **PDF to JPG:** `lib/utils/pdfToJpg.ts` dynamically imports `pdfjs-dist` and sets the worker to `/pdf.worker.min.mjs`. `predev` and `prebuild` copy the worker from `node_modules` into `public/`; the copy is gitignored. Test it under `npm run preview`.
- **Document scan:** `lib/utils/scanPdf.ts` caps cropped sources at 2400 px, renders A4 pages at 150 DPI and reuses the CNIC filters. There is no automatic edge detection, perspective fix or OCR.
- **Passport sheet:** `lib/utils/passportSheet.ts` keeps grid math pure and renders at 300 DPI with a 200 fallback. It centre-crops with zoom only, not background removal. `printSheetMm` is the generic print path.
- **Split PDF:** `parsePageRanges` in `lib/utils/pdfTools.ts` is pure and tested; extraction and every-N splitting use the same dynamic `pdf-lib` path. There is no ZIP; outputs download individually.
- **Merge PDF:** `lib/utils/pdfTools.ts` inspects and merges PDFs with `pdf-lib` behind a dynamic import. Encrypted PDFs are skipped, not cracked; there are no thumbnails yet.
- **Image to PDF:** `lib/utils/imagesToPdf.ts` imports `pdf-lib` dynamically inside `buildImagesPdf`; never move it into the shared layout. Images are re-encoded as JPEG, capped at 4000 px and processed one at a time.
- **Photo resizer:** `lib/utils/photoResizer.ts` keeps unit/crop/target math pure; `PhotoResizeTool.tsx` debounces the final encode and draws a 720 px preview. Output is capped at 6000 px. Canvas writes pixels, not DPI metadata.
- **Light-only theme:** no `dark:` variants, no theme switch, no stored preference. Use tokens from `app/globals.css`, not raw hex.
- **Build output:** `.open-next/` is currently tracked; do not add more build output. See `IMPROVE.md` I-17.

## Deployment

Production deploys through Cloudflare Workers Builds when changes merge to `main`. There are no GitHub Actions. The Cloudflare dashboard is the source of truth for build settings; verify and record each deploy in `WORKLOG.md`. `npm run deploy` is a manual fallback only.

Config: `wrangler.jsonc`, `open-next.config.ts`, `next.config.ts`.

## Do not

- Do not commit `.env`, secrets, or `node_modules`/`.next`/new `.open-next` output.
- Do not add a dependency or third-party script without approval.
- Do not change DNS, domains, dashboard build settings, or Cloudflare account config.
- Do not add a code comment unless asked.
- Do not change `build` to `opennextjs-cloudflare build`.
- Do not run `npm run deploy`; the owner performs the final production deploy.
