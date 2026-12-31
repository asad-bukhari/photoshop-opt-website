# IMPROVE.md

## Release follow-ups (2026-12-26)

- [ ] **P1 — Strict 20 KB compression.** Test the existing compressor against portals requiring strictly less than 20,000 bytes. The current 20 × 1024 budget allows 20,480 bytes. Address separately from the new increase-size tool.
- [ ] **P1 — Dependency review.** Triage the 14 npm audit findings recorded in WORKLOG.md, especially cross-spawn and Vite. Keep development servers on loopback.

## Public page delivery

### Bulk image follow-ups

- Profile peak memory on physical low-memory Android devices during large image decoding, cancellation and ZIP export. Desktop viewport tests cannot measure device memory pressure. Revisit the Pro batch limits using those results.

### Bulk PDF follow-ups

- [ ] Verify larger image-heavy templates on physical Android and iOS devices before increasing batch limits. Test regional scripts separately before promising support beyond the standard PDF font.
- [ ] XLSX import is deferred. Keep CSV as the supported source until the owner approves an XLSX dependency and import requirements.

Preview and deploy package prerendered pages using scripts/static-pages.mjs. Keep document navigation on native anchors. Monitor HTTP status and static asset delivery across public pages after each release. PR #41 returned intermittent 500 and 503 errors despite a healthy status endpoint. Check repeated page loads and downloads for CPU timeouts and cross-request promise failures. Verify redirects, headers and static assets alongside health. After #43 the repeated route checks passed. Recheck occasional browser connection resets and QUIC errors from another network before considering any transport changes.

Prioritized backlog for Zaibi Tools. Based on `main` at `da3222a` (2026-10-29). Uncommitted work is out of scope.

## Mobile release gate

The compressor now checks strict decimal KB limits. Test on Android Chrome and iPhone Safari with the keyboard open and closed. Give five first-time users a sample photo and ask them to make a file under 20 KB from the homepage, then find and open it. Give no hints. Record completion, time, extra taps and where each user hesitated. Require four unaided successes and verify the actual bytes. Repeat after fixing blockers. Compare existing aggregate download clicks where available. A click alone cannot confirm a saved file.

- **P1** — trust, legal, privacy, or correctness risk. Fix before promoting the claim.
- **P2** — real bug, performance issue, SEO gap, security hardening, or accessibility gap.
- **P3** — polish, maintainability, or low-risk improvement.
- **DECISION** — needs the owner's answer before implementation.

---

## P1 — fix before promoting claims

- [x] Verified support mailbox delivery on 2026-12-28; candidate displays only support@zaibitools.com.
- [ ] Production Pro launch: follow [production-launch.md](docs/production-launch.md) for dedicated D1, Google and account privacy/analytics gates, plus separate live billing approval and implementation. Both production auth and client navigation flags default off.

- [ ] Confirm that any historical deployment token in previously tracked build output has been revoked. The public release stops tracking the generated environment module and removes compiled environment values before upload. No Git history rewrite or token rotation was performed.

- [x] Clarify public availability across guides, navigation, FAQ, About, Privacy and Terms. All 15 free tools remain available. Account and billing disclosures still need review before any provider launch.

- [ ] **Review the [Phase 6 account data inventory](docs/account-data-review.md) before provider activation.** Approve changes for Privacy, About, Terms and checkout, plus a verified support channel. Define retention, account deletion, subscription cancellation and backup handling. Confirm which provider tokens need storage and how they are protected.
- [ ] **Check callback logging at ingress.** A synthetic OAuth error request exposed its query marker in the local dev log even though the browser received a generic redirect. Verify production redaction, access and retention before real sign-in. Use disposable markers only.
- [ ] **Decide analytics coverage on account and editor pages.** Both scripts were requested on private routes. Determine whether to exclude them or review their actual payloads in an approved isolated environment. Stubbed script requests do not establish vendor behavior.

- [x] **Preserve explicit Pro revocations during billing reconciliation.** Fixed and verified locally on 2026-12-27. Signed synthetic replay, cancellation, stale events, reactivation and renewal preserved revokedAt and denied both editors on dev and Worker preview. The former expected failure is a normal regression. This change cannot recover a timestamp lost before the fix.

- [ ] **Validate Paddle sandbox end to end before release.** Confirm hosted checkout and customer portal URL formats, both USD intervals, renewals, failed payments and cancellations with a real sandbox account and signed deliveries. Review billing disclosures, customer email sharing, retention, refunds, disputes, price changes, abandoned checkouts and customer recovery with the owner before any live integration. The sandbox implementation has no production payment mode.

- [ ] **Approve account disclosures before enabling Google sign-in.** The privacy page currently says the site does not collect names. Optional Google authentication stores profile and session data in D1. Review retention, account deletion, Google data use, analytics on account pages and callback logging with the owner. Keep production auth disabled until the disclosures and production configuration are approved.

- [ ] **I-08 — Replace stale deployment docs and verify Workers Builds.** `README.md:118` still says deployment is manual; this branch corrects the old `CLAUDE.md` line. The project rule is Workers Builds auto-deploy on merge to `main` with no GitHub Actions. The repo has no proof of the dashboard setting. Manual `npm run deploy` succeeded on 2026-10-31 and the live routes were verified, but Workers Builds still did not publish the merges. Confirm the setting in Cloudflare, record it in `WORKLOG.md`, and update `README.md`. No Pages references were found.

## P2 — correctness, performance, SEO, security

- [ ] **GPS Photo Stamp** — verify native file capture and large photo memory use on physical Android and iOS devices. Keep coordinates manual.

- [ ] **I-10 — Debounce CNIC preview rendering.** `components/CnicOptTool.tsx:98-120` regenerates a 1240x1754 PNG and runs per-pixel filters/unsharp on every option change, including slider drags. Debounce, cancel stale work, and avoid re-rendering unchanged inputs.
- [ ] **I-13 — Add robots and Open Graph images.** `app/sitemap.ts` now lists the new routes. Still missing: `app/robots.ts` and per-page Open Graph images. Add them in the SEO technical branch.
- [ ] **I-14 — Add a contact route.** `main` has no contact page. Decide whether the public contact method is a page, a `mailto:` link, or both. **DECISION:** choose the supported contact channel.
- [ ] **I-15 — Add SRI for jsPDF.** `components/CnicOptTool.tsx:64` loads `jspdf.umd.min.js` from cdnjs without `integrity` or `crossOrigin`. Pin the exact file and add a verified SRI hash.
- [ ] **I-17 — Untrack `.open-next` build output.** `main` tracks 89 files under `.open-next/`, so every build dirties the tree. Remove them from the index, add `.open-next/` to `.gitignore`, and confirm Workers Builds still produces its own output. **DECISION:** coordinate with the deploy setup before removing.
- [ ] **I-21 — Remove the `color-boost` type mismatch.** `lib/types.ts:48` includes `color-boost`, but the UI uses `enhanced` (`components/CnicOptTool.tsx:454`) and the engine handles `enhanced` (`lib/utils/cnicOptimizer.ts:295`). Remove `color-boost` or alias it.
- [ ] **I-22 — Expose or remove hidden CNIC controls.** `lib/types.ts:58-62` includes brightness, contrast, sharpness, `borderGrid`, and `dateStamp`; the UI exposes none of them. Either add controls or remove the unused surface.
- [ ] **I-32 — Add keyboard panning to the photo resizer crop.** The canvas crop preview responds to pointer drag and the zoom slider is keyboard accessible, but there is no keyboard way to move the crop. Add arrow-key panning or equivalent buttons.
- [ ] **I-23 — Align the `customScale` range.** `lib/types.ts:57` says 0.5–1.5; the slider allows 0.7–1.3 (`components/CnicOptTool.tsx:495-497`). Pick one range and update the comment and UI.

## P3 — polish and maintainability

- [ ] **I-24 — Stop hard-coding the health version.** `app/api/health/route.ts:8` returns `3.0.0`; read the package version or expose a build identifier.
- [ ] **I-25 — Document the HSTS header.** `README.md:132` lists four security headers; `next.config.ts:19` also sets `Strict-Transport-Security`. Add it to the README.
- [ ] **I-33 — Optionally write JFIF DPI density for JPEG exports.** `lib/utils/photoResizer.ts` keeps the pixel size but Canvas does not write DPI metadata. Add a tested JFIF density write only if the output still opens correctly everywhere.
- [ ] **I-34 — Avoid double JPEG encoding in image-to-PDF when safe.** `lib/utils/imagesToPdf.ts` always re-encodes through Canvas. Embedding the original JPEG/PNG when there is no rotation or downscale would preserve quality and reduce PDF size, but EXIF orientation must be handled first.
- [ ] **I-35 — Add drag/touch positioning to the passport sheet.** The sheet centre-crops with a zoom slider; a drag crop like the photo resizer would let users correct head placement without editing the source. Add after the print-measurement check.
- [ ] **I-36 — Optional edge detection for document scans.** `lib/utils/scanPdf.ts` relies on manual crop and rotate. Automatic edge/perspective detection was excluded from v1; revisit only with a proven on-device approach that keeps files local.
- [ ] **I-37 — Add free-angle straightening to crop/rotate.** The tool rotates in 90-degree steps only. A small-angle rotate/slider would help straighten scanned photos, but adds a second transform and more edge cases.
- [x] **I-38 — Audit the header at eleven tools.** Mobile-first redesign uses a categorized, scrollable Tools menu and three desktop quick links. Chromium verified 320, 1024 and 1280 px without viewport overflow.
- [ ] **I-39 — Review dependency security advisories.** The installed Next.js 16.4.3 release triggered a security warning; `npm audit --omit=dev` reported three moderate package-level findings, no high or critical findings, and no automatic Next.js fix. Confirm applicable advisories and available compatible patched versions, then test a separate upgrade branch before deployment. **DECISION:** dependency change requires owner approval.
- [x] **I-40 — Initial growth tools batch.** Implemented FPSC JPEG under 30 KB (official source linked), exact-KB JPEG growth, and signature background removal. All three passed browser smoke tests. HEIC skipped at owner request; no decoder dependency added.
- [ ] **I-41 — Evaluate target-size PDF compression.** Preserve selectable text where feasible and disclose any rasterization. Validate actual file sizes and mobile memory limits before proposing implementation.

---

- [ ] **I-31 — Split registry content from nav metadata if the bundle grows.** `lib/data/tools.ts` is imported by the client Header and Footer, so it also pulls the FAQ arrays from `initialData.ts` into their chunks. It is small today; revisit if the registry grows or the shared chunks get noticeably larger.

## Done

Move completed items here with the date and commit.

- [x] **I-27 (2026-12-15)** Closed as obsolete: all advertising was removed, including Adsterra banners, Popunder, and Social Bar. Commit `74c4f9e`, PR #35.

- [x] **I-29 (2026-10-31)** Added Vitest 5.0.5 as a dev dependency, `vitest.config.mts`, the `npm run test` script and 8 pure-function tests for `format`, `estimateDataUrlSize`, `clamp255` and `computeOtsuThreshold`. Canvas/browser flows stay manual; Playwright remains unapproved. Commit `f2543b0`, PR #18.

- [x] **I-09 (2026-10-30)** Object URLs are now created and revoked through `lib/utils/objectUrls.ts`. `ImageOptTool` tracks the original preview URLs and revokes them on reset and unmount; `cnicOptimizer.loadImage` revokes its URL after decode; `CnicOptTool` uses the new `useObjectUrl` hook. Commit `f9dc503`, PR #13.

- [x] **I-30 (2026-10-29)** Upgraded Next.js from 15.5.25 to 16.4.3, `@opennextjs/cloudflare` to 1.20.14 and Wrangler to 4.155.0. `npm run preview` now builds and serves without the escape flag. Commit `342c907`, PR #9.

- [x] **I-05 (2026-10-29)** Removed "without quality loss", "up to 80%" and "batch multi-threaded" from the metadata and copy; the tool page and FAQ now describe the target-size process and sequential processing. The unused `REPO_INFO` block was removed. Commit `17fe0fd`, PR #7.
- [x] **I-07 (2026-10-29)** Added `/privacy` with analytics, ads, hosting logs and jsPDF coverage, and linked it from the footer and tool content. Contact details are omitted until the owner confirms a mailbox (I-14). Commit `17fe0fd`, PR #7.
- [x] **I-20 (2026-10-29)** Renamed the visible labels and internal names to "Image Compressor" and "CNIC Photocopy"; removed the "optimation" strings from the source. Commit `17fe0fd`, PR #7.
- [x] **I-28 (2026-10-29)** Removed the unsupported "up to 80%" claim rather than backing it with a benchmark. Commit `17fe0fd`, PR #7.

- [x] **I-00 (2026-10-29)** Confirmed the repository targets Cloudflare Workers via OpenNext, not Pages; no Pages configuration was found.
- [x] **I-26 (2026-10-29)** Removed the dark mode and theme switch entirely; the site is light-only with `color-scheme: light`, so there is no stored-preference flash. Commit `8d6f439`, PR #2.
- [x] **I-01 (2026-10-29)** Removed the malicious-scanner claim. The modal now says the tools read files with the Canvas API in the browser; no validator is implied. Commit `c37f26c`, PR #3.
- [x] **I-12 (2026-10-29)** Removed the hard-coded "All Systems Active" badge from the header. Commit `c37f26c`, PR #3.
- [x] **I-18 (2026-10-29)** The file-handling modal now uses `aria-labelledby`, a focus trap, Escape to close, focus restore, body scroll lock, and a 44 px close button. Commit `c37f26c`, PR #3.
- [x] **I-02 (2026-10-29)** Removed the HEIC support claim. The UI accepts JPG, PNG, WebP and AVIF input and does not claim HEIC decoding. Commit `72feb3e`, PR #4.
- [x] **I-04 (2026-10-29)** Removed AVIF from the export UI, so the tool no longer downloads WebP bytes with an `.avif` name. The engine fallback is unchanged and unreachable from the UI. Commit `72feb3e`, PR #4.
- [x] **I-11 (2026-10-29)** Removed the unused "Strip EXIF" and "Lossless quantization" controls. The UI now states that re-encoding removes EXIF automatically. Commit `72feb3e`, PR #4.
- [x] **I-19 (2026-10-29)** Removed the "max 25MB" claim; the UI states that there is no enforced file-size limit. Commit `72feb3e`, PR #4.
- [x] **I-03 (2026-10-29)** Corrected the copy to 150 DPI and about 85 x 53 mm; the engine and 500x315 px card frames are unchanged. Commit `c6d78cb`, PR #6.
- [x] **I-06 (2026-10-29)** Removed the automatic boundary-alignment and aspect-lock claims. The UI now says the photo is fitted into a fixed card frame and is not straightened or cropped. Commit `c6d78cb`, PR #6.
- [x] **I-16 (2026-10-29)** Removed the sticky mobile ad and reduced each page to one responsive ad unit (mobile 300x250, desktop 728x90). Commit `c6d78cb`, PR #6.
