# Zaibi Tools — Browser Image, Photo and CNIC Tools

## Public availability

The 15 free tools are available without accounts. Both Pro guides describe unavailable features. Production Google sign-in requires the production D1 binding, the approved origin, the activation flag and the configured credentials. Live payments remain disabled. The sandbox instructions below apply to local development. The public static /pricing and /refund-policy pages explain planned monthly and annual subscriptions and the intended Paddle refund process; they do not enable offers or payment. Review and approve the account and billing disclosures before activating any real service.

## Mobile workflows

Choose a photo to process it automatically where defaults are sufficient. Tap Download to save. Editors keep required choices visible, and multi-page workflows allow ordering or range selection before generation. Expand help or optional settings as needed. The compressor uses decimal KB and checks the actual encoded bytes. A photo under 20 KB must be at most 19,999 bytes. Oversized results carry a warning.

The fifteen free browser tools and focused KB pages work without an account:

- **Photo & Signature Resizer** (`/photo-signature-resizer`) — resize a photo or signature to exact pixels or mm at a chosen DPI, set a maximum and minimum KB, crop, add an optional name/date strip, and download JPG, PNG or WebP.
- **Crop & Rotate Image** (`/crop-rotate-image`) — trim edges with sliders, rotate in 90-degree steps and download JPG, PNG or WebP.
- **Image Converter** (`/image-converter`) — convert one image between JPG, PNG and WebP with a quality control and live preview.
- **Image Compressor** (`/image-compressor`) — compress JPG, PNG or WebP images to a target size in KB, convert formats, and crop to social-media presets. Re-encoding drops EXIF/GPS metadata; AVIF input is accepted when the browser can decode it.
- **20/50/100 KB pages** (`/compress-image-to-20kb`, `/compress-image-to-50kb`, `/compress-image-to-100kb`) — open the image compressor with the target already set, each with its own copy and FAQ.
- **Image to PDF** (`/jpg-to-pdf`) — combine JPG, PNG and WebP images into one PDF with page size, orientation, margin and quality controls.
- **Merge PDF** (`/merge-pdf`) — join several PDFs in the chosen file order, with page counts and protected-file handling.
- **Split PDF** (`/split-pdf`) — extract page ranges into one PDF or split every N pages into separate files, without ZIP.
- **FPSC Photo Maker** (`/fpsc-photo-maker`) — prepare a passport-style JPG strictly below 30 KB, verify the actual file size, and consult the official FPSC guide.
- **Increase Image Size in KB** (`/increase-image-size`) — enlarge a JPG to an exact decimal KB target with valid JPEG comment segments, retaining its dimensions and existing metadata. PNG/WebP can first be converted to JPG; adding bytes does not improve image quality.
- **GPS Photo Stamp** (`/gps-photo-stamp`) — add a manual location, coordinates, date, time or logo to one photo and save a JPG. The default Conota logo sits at top right. Remove it or replace it with a custom logo and tap the preview to position it. No geolocation lookup or EXIF GPS writing.
- **Signature Background Remover** (`/signature-background-remover`) — clean up a supplied, authorized handwritten signature with adjustable strength, optional trim, and transparent PNG or white JPG.
- **Passport Photo Sheet** (`/passport-photo-maker`) — crop one photo to 35x45 mm, 2x2 inch or custom, repeat it on 4x6, A4, Letter or 3R, and print or download.
- **Document Scan Cleanup** (`/photo-to-scanned-pdf`) — crop, rotate and filter phone photos of documents, then export one multi-page A4 PDF.
- **PDF to JPG** (`/pdf-to-jpg`) — render every PDF page to a separate JPG with a chosen scale and quality, all in the browser.
- **CNIC Photocopy** (`/cnic-photocopy`) — place CNIC/ID front and back on a card-sized A4, Letter, Legal or 3R sheet with scan-enhancement filters and an optional purpose watermark.

All processing happens **entirely in the browser** using the HTML5 Canvas API. Files are never uploaded to any server.

**Live:** https://zaibitools.com (fallback: https://optipack-portal.asadbukhari65813.workers.dev)

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4, `lucide-react` icons |
| Language | TypeScript (strict) |
| Hosting | Cloudflare Workers via `@opennextjs/cloudflare` 1.20.14 + Wrangler 4.155 |
| PDF export (CNIC) | `jsPDF`, loaded on demand from a CDN |
| PDF build (new tools) | `pdf-lib` 1.17.1 (MIT), dynamic import on `/jpg-to-pdf`, `/merge-pdf`, `/split-pdf`, `/photo-to-scanned-pdf` and `/passport-photo-maker` |
| PDF rendering | `pdfjs-dist` 6.4.299 (Apache-2.0), dynamic import on `/pdf-to-jpg`; worker served from `public/` |
| Tests | Vitest for helpers, access decisions, the Pro access route and local billing state |

## Bulk Image Processor (Pro)

Open `/bulk-image-processor` for the guide or `/account/bulk-image-processor` for the Pro workspace. The free `/image-compressor` still handles multiple files without sign-in.

1. Select up to 50 JPG, PNG, WebP or browser-supported AVIF files. Each source is limited to 20 MB and 32 megapixels.
2. Keep original dimensions, fit within bounds or center-crop to exact dimensions. Outputs are limited to 6,000 pixels per side and 16 megapixels. Optionally add text or a logo (5 MB and 4 megapixels maximum).
3. Select JPG (white background), WebP or PNG. JPG and WebP support fixed quality or a strict size target in decimal KB. PNG preserves transparency and has no size target. Name results with `{name}`, `{index}`, `{width}` and `{height}`. Duplicate names get numeric suffixes.
4. Review each result. Processing runs sequentially in the browser and retains up to 50 MB of outputs. Cancel to keep completed files. The ZIP contains only successful results within target. Oversized results remain available individually at the requested dimensions.

Save a JSON preset to reuse options and the naming pattern. The preset excludes images, logo, watermark text and account data. Supply private inputs again after loading it.

## Bulk PDF Generator (Pro)

Open `/bulk-pdf-generator` for the public guide. The editor at `/account/bulk-pdf-generator` requires an active Pro entitlement. Google and Paddle configuration is described below. The 15 free tools remain available anonymously.

1. Export one worksheet as comma-separated UTF-8 CSV with unique column headers. Keep IDs as text to preserve leading zeros. XLSX import is deferred.
2. Choose a PDF with editable text fields or a flat page. Matching headers are selected automatically, ignoring case. Change the dropdowns to override them. Unmapped optional fields retain the template value, so start with a clean template.
3. For flat pages choose the page, add text, select its column and tap the preview. Adjust left and top as percentages of the visible page and size in points. Inspect several records and pages before generating.
4. Use a pattern such as `award-{ID}-{row}`. Column names in patterns are case sensitive. The reserved `{row}` token counts from one. The editor replaces unsafe characters and rejects duplicate filenames. Mapped values must be present on every record.
5. Choose whether to combine pages, generate, then download the ZIP, individual PDFs or the combined PDF in CSV order. Cancel between records to discard an unfinished batch. Save completed files before changing settings or leaving the page.

The browser processes a single CSV (up to 1 MB, 100 data rows, 100 columns, 4,096 characters per cell) and a single PDF (up to 5 MB, 10 pages and 100 editable text fields). Up to 50 manual placements, 200 output pages and 30 MB of individual PDFs per batch. Split large batches on devices with limited memory. PDF forms are flattened. Mapped text must be single-line and supported by standard Helvetica. No OCR, XFA, protected files or digital signature preservation. Preview checks cannot guarantee every unusual PDF layout.

The server checks access at workspace entry and again before generating via a bodyless `GET /api/pro/access`. No document or CSV content is needed for that request. The check controls access to the workspace and cannot recall client code or files already downloaded. No server-side generation or document storage is involved.

## Production launch preparation

See [account-only operations](docs/account-only-operations.md) and the [production launch runbook](docs/production-launch.md) for the owner-approved account-only activation, separate D1 and Google configuration, privacy/analytics safeguards, and Paddle approval. Production Google login requires the explicit tracked runtime flag and all auth bindings; missing configuration fails closed. Live payment integration and activation are separate work. Keep sandbox billing local.

## Account navigation

On configured localhost and production origins, the header uses a private, uncached status request to show Sign in or My Account. Signed-in Free users follow Pro tool links to their account. Verified Pro members get workspace links. The server checks workspace and batch permissions independently.

## Optional accounts (local development)

Public documents remain static. The Worker handles health, Google authentication and optional Paddle sandbox billing. Account records and sessions use the dedicated production D1 when configured; local test billing and login use a separate local D1. No tool sends files to D1. No live payment integration is enabled.

1. Use Node 22.23 or later in the same Linux environment as the dependencies. Run `npm ci` and `npx wrangler d1 migrations apply DB --env local --local` from the repository root. A repeat run should find no pending migrations. Keep the all-zero database ID local.
2. Configure a Google OAuth Web application, consent screen and test users. Register `http://localhost:3000/api/auth/callback/google` for development and `http://localhost:8787/api/auth/callback/google` for preview. Match the exact port, host and scheme in the browser, Google configuration and BETTER_AUTH_URL.
3. Check `git check-ignore .dev.vars .dev.vars.local`. Put real values only in an ignored local `.dev.vars` file. Generate a private random secret of at least 32 bytes. These examples are placeholders.

```text
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=<random-secret>
GOOGLE_CLIENT_ID=<web-client-id>
GOOGLE_CLIENT_SECRET=<web-client-secret>
```

4. For the optional local account environment run `NEXT_DEV_WRANGLER_ENV=local npm run dev`. Open `/account`, sign in with a Google test user, confirm Free, then use `/sign-out`. Revisit `/account` to confirm the redirect. For `npm run preview -- --env local`, change the origin to `http://localhost:8787` and restart. Without configuration, sign-in is unavailable and all free tools remain accessible.
5. The public build must use the default environment. Never deploy the local environment. Before enabling any provider, resolve the open questions in [the privacy review](docs/account-data-review.md), obtain owner approval, configure and test production infrastructure, and separately review the localhost restriction.

## Pro billing in Paddle sandbox

Use the [Paddle sandbox](https://developer.paddle.com/build/tools/sandbox/) only. Run all local migrations above, including 0003 and 0004. The free tools require neither billing nor login. The account page shows a disabled sandbox message until configuration is complete.

1. In the sandbox catalog create one Pro product with two recurring USD prices, quantity one, no trial. Set monthly to $7.99 and annual to $59.00. The Worker checks price amount, USD currency and interval before starting checkout.
2. Configure the sandbox [default payment link](https://developer.paddle.com/build/transactions/default-payment-link/) required to create transactions. Create a [hosted checkout](https://developer.paddle.com/paddle-js/about/hosted-checkout/) with a sandbox launch URL on a Paddle sandbox subdomain such as `<name>.sandbox.paddle.io`. Use a bare `/hsc_...` or `/checkout/hsc_...` link with no query or fragment. Set the return destination to the account page. This app passes a server-created transaction ID to Paddle. It never reads card details or accepts a return URL as proof of payment.
3. Create a sandbox API key with permissions to read prices and create customers, transactions and customer portal sessions. Configure a sandbox webhook notification destination for `POST /api/billing/webhook`. Delivery from Paddle requires an owner-approved reachable HTTPS endpoint. Localhost alone cannot receive external notifications. Do not expose the whole development server. No tunnel or deployment is configured here.
4. Subscribe to `transaction.completed`, `transaction.payment_failed`, `transaction.past_due` and subscription events for created, activated, updated, resumed, paused, past_due, canceled and trialing. Store the destination signing secret separately from the API key. Keep the server clock synchronized.
5. Add these placeholders with real **sandbox** values to the ignored local `.dev.vars` alongside the Google settings. Restart the local server. Price amounts default to the values shown. Update the catalog IDs and cents together when changing prices.

```text
PADDLE_SANDBOX_API_KEY=<sandbox-api-key>
PADDLE_SANDBOX_WEBHOOK_SECRET=<destination-signing-secret>
PADDLE_SANDBOX_CHECKOUT_URL=https://<name>.sandbox.paddle.io/checkout/<hosted-checkout-id>
PADDLE_MONTHLY_PRICE_ID=<monthly-price-id>
PADDLE_ANNUAL_PRICE_ID=<annual-price-id>
PADDLE_MONTHLY_CENTS=799
PADDLE_ANNUAL_CENTS=5900
```

Use a verified Google test account with a fresh email in the sandbox. The Worker creates a customer for that user and never adopts an existing customer by email. A pending checkout reuses the same transaction for 30 minutes and blocks switching intervals during that window. Recheck the account after webhook delivery. The portal button creates a new short-lived link for the signed-in customer's billing account. Never share or log the portal URL.

Test both intervals with sandbox payment methods only. Verify that an abandoned checkout stays Free, payment plus active subscription shows Pro, paid renewal extends access, failed payment removes access, and scheduled cancellation keeps access until period end. Confirm immediate cancellation, expiry, bad signatures, duplicate and stale deliveries, and portal isolation. Use local synthetic fixtures for tests without credentials. There is no test bypass in the app.

---

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Install & run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build (`next build`) |
| `npm run preview` | Build the Cloudflare worker and run it locally with `wrangler dev` |
| `npm run deploy` | Build with OpenNext and deploy to Cloudflare Workers |
| `npm run test` | Run Vitest with synthetic fixtures and in-memory SQLite for billing. No provider credentials required. |
| `npm run lint` / `npm run typecheck` | Type-check only (`tsc --noEmit`) |

---

## Project structure

```
app/
  layout.tsx            Root layout: fonts, metadata, light theme, shell
  page.tsx              Landing page (HomeHub)
  about/page.tsx        Creator profile, photo, public professional links and project information
  image-compressor/page.tsx  Image compressor page
  image-converter/page.tsx   Image format converter page
  crop-rotate-image/page.tsx Crop and rotate page
  photo-signature-resizer/page.tsx  Photo and signature resizer page
  compress-image-to-20kb/page.tsx  KB-target landing page (same for 50kb and 100kb)
  jpg-to-pdf/page.tsx   Image-to-PDF page
  merge-pdf/page.tsx    Merge PDF page
  split-pdf/page.tsx    Split PDF page
  cnic-photocopy/page.tsx    CNIC photocopy page
  passport-photo-maker/page.tsx Passport photo sheet page
  fpsc-photo-maker/page.tsx FPSC photo tool page
  increase-image-size/page.tsx Exact-KB JPEG grow tool page
  gps-photo-stamp/page.tsx              Manual photo stamp editor
  signature-background-remover/page.tsx Signature cleanup tool page
  photo-to-scanned-pdf/page.tsx Document scan cleanup page
  pdf-to-jpg/page.tsx   PDF-to-JPG page
  privacy/page.tsx      Privacy policy
  terms/page.tsx        Terms of use
  sitemap.ts            Sitemap for the public routes
  api/health/route.ts   Health check endpoint (GET /api/health)
  error.tsx             Route error boundary
  not-found.tsx         404 page
  globals.css           Tailwind v4 theme tokens + global styles
components/
  SiteShell.tsx         Skip link, header, main, footer, file-handling modal
  BrandLogo.tsx         Shared custom Zaibi wordmark and vector icon
  Header.tsx            Compact registry-driven nav, categorized Tools menu, file-handling trigger
  Footer.tsx            Registry-driven tool links and privacy blurb
  HomeHub.tsx           Landing page (quick starts, searchable directory, popular tasks, FAQ)
  MeetCreator.tsx       Compact homepage creator profile link
  ToolDirectory.tsx     Client-side tool search and category filters
  tool/                 Shared tool parts: ToolPage, ToolHero, FileDropzone,
                        HowToSteps, ToolFaq, RelatedTools, ResultActions, ToolIcon
  ImageOptTool.tsx      Image optimizer UI (dropzone, KB shortcuts, advanced controls, compare slider)
  PhotoResizeTool.tsx   Resizer UI (crop preview, presets, KB targets, label strip)
  ImageConvertTool.tsx  JPG/PNG/WebP converter UI
  ImageConvertContent.tsx Converter content and limits
  CropRotateTool.tsx    Crop/rotate UI (sliders, rotation, exports)
  CropRotateContent.tsx Crop/rotate content and limits
  PhotoResizeContent.tsx Resizer long-form content and limits
  SizeLandingPageView.tsx Shared KB landing page
  SizeLandingContent.tsx  Per-size sections
  SizeLandingLinks.tsx    Cross-links between KB targets
  ImagesToPdfTool.tsx   Image-to-PDF UI (list, reorder, page setup)
  ImagesToPdfContent.tsx Image-to-PDF content and limits
  MergePdfTool.tsx      Merge PDF UI (list, order, progress)
  MergePdfContent.tsx   Merge PDF content and limits
  SplitPdfTool.tsx      Split PDF UI (ranges, every-N, downloads)
  SplitPdfContent.tsx   Split PDF content and limits
  CnicOptTool.tsx       CNIC print UI (uploads, layout controls, live preview)
  PassportPhotoTool.tsx Passport sheet UI (paper, copies, preview, exports)
  PassportPhotoContent.tsx Passport sheet content and limits
  ScanCleanupTool.tsx   Document scan cleanup UI
  ScanCleanupContent.tsx Document scan content and limits
  PdfToJpgTool.tsx      PDF-to-JPG UI (scale, quality, page downloads)
  PdfToJpgContent.tsx   PDF-to-JPG content and limits
  SecurityModal.tsx     Privacy/security modal
  CornerMarks.tsx       Decorative print marks + scale ruler
lib/
  types.ts              Shared domain types
  data/tools.ts         Tool registry: nav, footer, home, sitemap, related tools
  data/initialData.ts   Presets and FAQ content
  data/photoResizer.ts  Resizer presets, defaults and unit labels
  data/sizeLandingPages.ts  Unique 20/50/100 KB page sections
  data/passportSheet.ts     Passport papers, photo presets and defaults
  hooks/useObjectUrl.ts Object URL lifecycle for File/Blob previews
  utils/objectUrls.ts   Create/revoke object URL helpers
  utils/loadImage.ts    File/URL image decoding with a friendly error
  utils/imageConvert.ts JPG/PNG/WebP conversion and test
  utils/imageConvert.test.ts
  utils/cropRect.ts        Shared percentage crop and rotation math
  utils/cropRotate.ts      Crop/rotate rendering and encoding
  utils/download.ts     Blob/Data URL download helpers
  utils/format.ts       Byte and filename formatting
  utils/photoResizer.ts    Resizer math, crop, label strip and encoding
  utils/canvasEncode.ts    Shared target-size canvas encoder
  utils/imageFilters.ts    Shared CNIC/image filter functions
  utils/pdfExport.ts       Shared jsPDF loader, paper sizes and JPEG conversion
  utils/printSheet.ts      Shared print-window helper
  utils/imagesToPdf.ts     Page math, image preparation and pdf-lib assembly
  utils/imagesToPdf.test.ts PDF layout tests
  utils/pdfTools.ts        PDF inspection, merge, range parsing and split helpers
  utils/passportSheet.ts   Grid math, sheet rendering and passport PDF
  utils/passportSheet.test.ts Passport grid tests
  utils/scanPdf.ts         Scan crop/filter/render and PDF assembly
  utils/scanPdf.test.ts    Scan crop/filter tests
  utils/pdfToJpg.ts        PDF.js loading and per-page JPEG rendering
  utils/pdfToJpg.test.ts   PDF-to-JPG helper tests
  utils/pdfTools.test.ts   Merge integration tests
  utils/toolSchema.ts      Shared JSON-LD builder
  utils/toolMetadata.ts    Shared metadata builder
  utils/imageOptimizer.ts  Image processing engine (Canvas)
  utils/cnicOptimizer.ts   CNIC sheet rendering + filters (Canvas)
  utils/*.test.ts       Vitest tests for pure helpers
vitest.config.mts       Vitest config and `@` alias
```

Add a new tool by adding one entry to `lib/data/tools.ts` and one page; header, footer, home hub, sitemap and related-tool links read from the registry. Use `kind: 'landing'` for content pages that should stay out of the navigation.

Path alias: `@/*` maps to the project root.

---

## Deployment (Cloudflare Workers)

The app is deployed as a Cloudflare Worker using OpenNext.

### Credentials

Wrangler reads the following from a **gitignored `.env`** file at the project root:

```
CLOUDFLARE_API_TOKEN=...
CLOUDFLARE_ACCOUNT_ID=...
```

Use deployment credentials only for Wrangler. OpenNext can compile local environment files into its generated server module. The mandatory `scripts/static-pages.mjs` packaging step replaces those exports with empty objects for this public-only Worker. Never upload raw build output before that step. Keep the generated environment module out of Git. Runtime bindings must be reviewed separately.

The pdf.js worker is copied to `public/pdf.worker.min.mjs` by `predev` and `prebuild`; it is generated and gitignored.

### Deploy

```bash
npm run deploy
```

This runs `opennextjs-cloudflare build` (which invokes `next build`, then bundles the worker) followed by `node scripts/static-pages.mjs` and `wrangler deploy`. Preview uses the same packaging step. It copies public HTML and the sitemap to Worker assets and generates security headers and legacy redirects from the Next.js manifest. Use ordinary page links to avoid client requests for server component payloads.

Check Workers Builds after merge. Verify that public pages are served as assets. The owner-authorized fallback is the deploy command above.

### Configuration files

- `wrangler.jsonc` — Worker name, compatibility flags, assets binding.
- `open-next.config.ts` — OpenNext Cloudflare adapter config (defaults).
- `next.config.ts` — `output: "standalone"`, compression, 301 redirects from `/image-opt` and `/cnic-opt`, security headers.

---

## Privacy & security

- All image and document processing runs client-side. Account requests contain no tool files.
- **Metadata stripping:** re-encoding through Canvas drops EXIF/GPS data.
- **Preview URLs:** file previews use object URLs that are revoked on reset, source change and unmount.
- **Security headers** (set in `next.config.ts`): `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.

---

## Analytics

- **Google Analytics 4** (`G-3QKCPR8SR3`) is included via PublicAnalytics in the root layout on public document routes (async loader + inline config). Private account, sign-in, sign-out and API paths exclude analytics.
- **Ahrefs Analytics** (`nYIfq1Sq01WsE2PF+Z6tzw`) is a literal async `<script>` inside the `<head>` in `app/layout.tsx`. It is server-rendered on every route so the Ahrefs installation check can find it in raw HTML. Keep it in `<head>`; do not move it behind `next/script` or a client-only injection.
- The site displays no advertising; all ad scripts and banner components were removed on 2026-12-15.

---

## Notes & known limitations

- **Fonts:** `next/font/google` downloads font files at build time. On networks with broken IPv6 DNS, the build hangs; the scripts set `NODE_OPTIONS="--dns-result-order=ipv4first --no-network-family-autoselection"` to work around this.
- **AVIF:** the UI does not offer AVIF output because the encoder falls back to WebP (`lib/utils/imageOptimizer.ts`). AVIF input is accepted when the browser can decode it.
- **PDF export (CNIC)** requires internet access to load jsPDF from cdnjs at runtime.
- **PDF build (image-to-PDF)** uses bundled `pdf-lib` behind a dynamic import. Images are re-encoded as JPEG and long sides above 4000 px are downscaled.

---

## License

Free to use. © Asad Bukhari. All rights reserved.
