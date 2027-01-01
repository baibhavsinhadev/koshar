# KOSHĀR — Backend Routes & Service Contracts

Status: planned, not implemented. Companion to PRD.md, Architecture.md, Rules.md, Phases.md, Design.md and Routes.md. This document elaborates the existing 11 HTTP endpoints; internal operations are not additional REST routes. Next.js App Router, TypeScript, MongoDB/Mongoose, custom auth, Cloudinary, simulated Razorpay/Stripe and controlled Resend/React Email delivery remain the selected architecture.

## 1. Execution model

- HTTP route handlers: external boundaries listed in Routes.md, located at `src/app/api/<path>/route.ts`.
- Server Actions: first-party mutations in `src/features/<domain>/actions.ts`; each validates inputs and independently authorizes the caller.
- Server queries: server-only reads in `src/features/<domain>/queries.ts`; Server Components call these directly, without HTTP loopback.
- Services: transactional domain logic in `src/features/<domain>/service.ts`; never directly callable from the browser.
- Schemas: Zod contracts in `schemas.ts`; Mongoose models in `src/models/`. Use Node runtime for database operations.

### Contract conventions

All identifiers below are opaque validated IDs unless explicitly called slugs. All inputs are proposed DTO fields, not raw MongoDB filters. `page` defaults to 1, `limit` to 24 (maximum 100); allowlist sorts and filters. Currency is INR/USD/EUR/GBP; amounts are integer minor units with explicit currency and rounding. Dates are ISO 8601 UTC. HTTP JSON success: `{ data, meta? }`; failure: `{ error: { code, message, fieldErrors?, requestId } }`. Actions return equivalent discriminated results. Never expose stack traces, session tokens, password hashes or internal notes to customers.

HTTP status: 200 read/update, 201 creation, 202 accepted asynchronous request, 400 malformed input, 401 unauthenticated, 403 unauthorized, 404 missing or concealed resource, 409 conflict/stock/version mismatch, 422 validation, 429 rate limit, 500 unexpected failure. Redirect only to validated same-origin paths. Private/draft responses use no-store; public reads use publication-aware cache tags. All mutations validate origin/CSRF as appropriate, ownership and permission; rate-limit public submissions.

### Access legend and proposed grants

| Actor | Default grants |
|---|---|
| P | Public published content only |
| G | Guest with scoped server session; own bag/order only |
| C | Customer; own account, bag, orders, wishlist and synthetic measurements |
| F | Founder; all administrative permissions, including publishing and access management |
| E | Editor; catalog, collections, content, provenance, draft preview and approval preparation; no publishing/pricing by default |
| U | Fulfillment; order/dispatch, inventory read, assigned Atelier inquiries; no pricing, content or access changes |

Permission names in tables are explicit checks, not client-provided roles. Founder may delegate granular permissions. Admin sessions require completed 2FA. Protect the last founder account and audit role changes. These defaults refine the role templates in Routes.md and remain configurable.

## 2. HTTP route handlers (canonical inventory)

| Method and URL | Input | Result | Access / checks |
|---|---|---|---|
| POST /api/auth/login | email, password | customer session or admin challenge | P; generic errors, rate limit, rotate session |
| POST /api/auth/register | demo email, password, name | customer account | P; never accepts admin role |
| POST /api/auth/logout | current session | revoked session, cleared cookie | G/C/admin; origin check |
| POST /api/auth/magic-link | demo email | generic accepted response | P; controlled test inbox, expiring single-use token |
| GET /api/auth/verify | token | confirmation redirect | P; verify expiry, consume once on confirmed redemption; avoid scanner-triggered login |
| POST /api/auth/2fa/verify | challengeId, code | admin session | pending admin challenge; attempt limits, replay prevention |
| POST /api/payments/razorpay | orderId, idempotencyKey | simulated payment reference/status | G/C owner; INR order, server totals |
| POST /api/payments/stripe | orderId, idempotencyKey | simulated payment reference/status | G/C owner; international currency, server totals |
| POST /api/webhooks/razorpay | raw test event | acknowledgment | verified test signature, unique event ID |
| POST /api/webhooks/stripe | raw test event | acknowledgment | verified test signature, unique event ID |
| POST /api/media/sign | purpose, resourceId, mime, size | short-lived scoped upload parameters | admin media.write; allowlisted type/size/folder |

Payment adapters default to local simulation, no real merchant accounts or card collection. Test webhooks must validate raw body signatures using provider libraries when official test integrations are enabled; local simulated events use a separate trusted server-only path. Never accept a client claim of payment success. Magic-link confirmation can use a server action after the GET landing step. Media finalization verifies provider metadata and ownership before linking an asset.

## 3. Server-side queries and actions by domain

Tables specify operation, input, result, authorization and significant rules. Q = server query; A = Server Action; S = internal service. All names are proposed implementation contracts.

### 3.1 Storefront, catalog and editorial reads

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q getHome | currency | published hero, thesis, trio, heritage teaser, lookbook | P published only |
| Q listProducts | category, search, sort, page, limit, currency | cards, count, pagination | P active published products only |
| Q getProduct | slug, currency | gallery, variants, lot, care, price, pairings | P hide draft and private inventory details |
| Q listCampaigns | page, limit | published campaign summaries | P |
| Q getCampaign | slug, currency | spreads, credits, linked garments | P only published references |
| Q getHeritage | none | regional chapters and timeline | P |
| Q getPolicy | slug | published document and care matrix | P allowlisted policy slugs |
| Q getAtelierContent | none | published service copy | P |
| Q getCurrencyOptions | none | enabled currencies and display preference | P no private pricing configuration |
| A setCurrency | currency | validated preference | G/C session, reprice bag server-side |
| Q getSizeGuide | productId | size table and drape guidance | P published product |
| Q getPairings | productId, currency | published complementary products | P |

### 3.2 Bag, checkout, orders and payment

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q getBag | none | owned lines, totals, warnings | G/C scoped session |
| A addBagItem | variantId, quantity | updated bag | G/C validate availability and quantity |
| A updateBagItem | lineId, quantity | updated bag | G/C ownership and stock check |
| A removeBagItem | lineId | updated bag | G/C ownership |
| A mergeGuestBag | none | merged bag and conflicts | C server-derived guest session |
| Q quoteCheckout | demo address, shippingMethod, currency | quoteId, expiry, totals | G/C server price and illustrative tax/duty |
| A createOrder | quoteId, demo contact/address, idempotencyKey | orderId, locked totals, status | G/C atomic reservation and order creation |
| Q getOrderConfirmation | orderId | receipt, reference, timeline | C owner or scoped G session |
| Q listMyOrders | page, limit | order summaries | C owner only |
| Q getMyOrder | orderId | order, tracking, sample invoice availability | C owner only |
| Q getSampleInvoice | orderId | sample invoice DTO | C owner, no legal invoice claim |
| S reserveStock | orderId, variant quantities, expiry | reservation | transaction, conditional available stock updates |
| S releaseReservation | reservationId | released state | idempotent, only active reservation |
| S expireReservations | now, batchSize | processed count | internal scheduled or opportunistic cleanup |
| S initiatePayment | orderId, provider, idempotencyKey | test payment record | owner checked at boundary, locked totals |
| S processPaymentEvent | verified event | payment/order transition | unique provider event, atomic transition |
| S finalizePaidOrder | orderId, paymentId | confirmed order | consume reservation once, queue test email |
| S handleFailedPayment | orderId, paymentId | failed/pending result | release or retain reservation according to expiry policy |

### 3.3 Customer account and Atelier

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q getAccount | none | safe profile summary | C owner |
| A updateProfile | displayName | safe profile | C owner |
| Q getWishlist | page, limit, currency | published saved pieces | C owner |
| A savePiece | productId | wishlist state | C published product, unique pair |
| A removePiece | productId | wishlist state | C owner |
| Q getPreferences | none | currency, synthetic addresses | C owner |
| A saveAddress | addressId?, synthetic address fields | address | C owner, demo data only |
| A removeAddress | addressId | updated list | C owner |
| A updatePreferences | currency, defaultAddressId? | preferences | C validate owned address |
| Q getMeasurements | none | synthetic profile | C owner |
| A saveMeasurements | synthetic chest, shoulder, waist, outseam, height, unit, consent | profile | C demo only, normalize units |
| A deleteMeasurements | none | deleted state | C owner |
| A submitAtelierInquiry | synthetic contact, mode, preferred time, garmentId?, optional synthetic measurements | reference | P/G/C rate limit, demo-only consent |
| A joinArchive | demo email, consent | generic accepted | P rate limit, no unsolicited delivery |
| A redeemMagicLink | confirmation token | session | P single use, rotate session |

### 3.4 Admin overview and catalog

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q getOverview | date range, currency | authorized KPIs, dispatch queue, low stock | overview.read, scope each metric |
| Q listAdminProducts | search, category, status, page, limit | SKU table | catalog.read |
| Q getAdminProduct | productId | draft/editor data and stock | catalog.read |
| A createProduct | title, slug, category, description, lotIds | draft product | catalog.write, unique slug |
| A updateProduct | productId, expectedVersion, editable fields | draft revision | catalog.write, optimistic concurrency |
| A archiveProduct | productId, expectedVersion | archive state | catalog.write, approved visibility change, preserve order history |
| A upsertVariant | productId, variantId?, sku, size | variant | catalog.write, unique SKU |
| A adjustStock | variantId, delta, reason, expectedVersion | stock and audit | inventory.write, cannot reduce below reserved |
| A setProductPrices | productId, currency amounts, expectedVersion | draft prices | pricing.write, integer amounts |
| A attachMedia | productId, verified assetId | draft media | catalog.write, verified asset ownership |
| A reorderMedia | productId, ordered assetIds, expectedVersion | draft media order | catalog.write, exact valid IDs |
| A detachMedia | productId, assetId | draft media | catalog.write, retain referenced assets |

### 3.5 Collections and lookbooks

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q listCollections | page, limit | admin collection list | collections.read |
| Q getCollection | id | draft collection and ordering | collections.read |
| A createCollection | title, slug, description | draft | collections.write |
| A updateCollection | id, expectedVersion, fields | draft revision | collections.write |
| A reorderCollectionProducts | id, ordered productIds, expectedVersion | draft ordering | collections.write, no duplicates |
| Q getLookbook | id | draft spreads and hotspots | editorial.read |
| A saveLookbook | id?, slug, title, spreads, credits, expectedVersion? | draft revision | editorial.write, validate layout blocks |
| A setGarmentHotspots | lookbookId, spreadId, productIds, expectedVersion | draft hotspots | editorial.write, valid references |
| A archiveCollection | id, expectedVersion | draft archive intent | collections.write, publication required |

### 3.6 Fulfillment and Atelier administration

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q listAdminOrders | status, search, page, limit | order pipeline | orders.read |
| Q getAdminOrder | orderId | order and permitted synthetic shipping fields | orders.read |
| A transitionOrder | orderId, targetStatus, expectedVersion | updated timeline | orders.write, allowed state transition |
| A setTracking | orderId, carrier, trackingReference | shipment | orders.write, validate reference |
| A generateSampleCustoms | orderId | illustrative declaration DTO | orders.read, no real filing |
| A triggerStatusNotification | orderId, eventType | test notification status | orders.write, deduplicate |
| A recordDemoReturn | orderId, lineIds, reason | return record | orders.write, no real refund |
| Q listAtelierInquiries | status, page, limit | inbox | atelier.read, assigned scope |
| Q getAtelierInquiry | id | synthetic measurements and notes | atelier.read, assigned scope |
| A assignAtelierInquiry | id, assigneeId | assignment | atelier.manage |
| A scheduleConsultation | id, demo date/time, mode | scheduled status | atelier.write, assigned scope |
| A updateAtelierStatus | id, targetStatus, expectedVersion | status | atelier.write, valid transition |
| A saveTailorNotes | id, notes, expectedVersion | internal notes | atelier.write, never public |

### 3.7 CMS, textile provenance and staging

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q listContentPages | none | page keys and revision status | content.read |
| Q getContentDraft | pageKey | draft blocks and version | content.read |
| A saveContentDraft | pageKey, blocks, expectedVersion | immutable revision | content.write, allowlisted blocks and sanitized content |
| Q listTextileLots | search, page, limit | lot registry | provenance.read |
| Q getTextileLot | id | lot details | provenance.read |
| A upsertTextileLot | id?, code, origin, composition, gsm, care, expectedVersion? | draft lot revision | provenance.write, unique code, fictional claims |
| A archiveTextileLot | id, expectedVersion | draft archive intent | provenance.write, reject invalid references |
| Q listRevisions | resourceType, resourceId | revision history | staging.read |
| Q getPreview | path, revisionSetId, currency | authorized shared render DTO | staging.preview, no-store |
| A createPreviewContext | revisionSetId, path, currency | scoped preview session | staging.preview, allowlisted paths |
| A setReviewChecklist | revisionSetId, copyVerified, imagesChecked, pricingLocked | review state | staging.review, bound to exact revisions |
| A approveRevisionSet | revisionSetId, expectedVersion | approval record | staging.approve, complete checklist |
| A publishRevisionSet | revisionSetId, expectedVersion, idempotencyKey | published references | staging.publish, atomic commit, audit and invalidate |
| A rollbackPublication | publicationId, targetRevisionSetId, expectedVersion | new publication record | staging.publish, validate dependencies and audit |

### 3.8 Settings, access and notifications

| Type / operation | Input | Result | Access / invariant |
|---|---|---|---|
| Q getCurrencyTaxSettings | none | manual FX and illustrative tax matrix | pricing.read |
| A updateCurrencyTax | rates, taxRules, expectedVersion | versioned settings | pricing.write, positive rates, INR base |
| Q getShippingSettings | none | zones, rates, packaging | shipping.read |
| A updateShippingSettings | zones, rates, packaging, expectedVersion | versioned settings | shipping.write |
| Q listTeam | page, limit | safe team and role list | access.manage |
| A inviteTeamMember | demo email, roleTemplate | test invitation | access.manage, no real outreach |
| A updateRoleGrants | userId, grants, expectedVersion | updated grants | access.manage, prevent last founder removal |
| A revokeTeamAccess | userId | revoked sessions | access.manage, audit |
| Q listAuditEvents | actorId?, action?, dateRange, page, limit | redacted audit records | audit.read |
| S appendAuditEvent | actor, action, target, requestId, safe diff | immutable audit record | internal, no secrets |
| S enqueueNotification | eventId, template, safe payload | outbox record | internal, unique event/template |
| S deliverTestNotification | outboxId | delivery result | internal, controlled inbox or log, retry bounded |

## 4. Frontend-to-backend coverage

| Frontend route group | Operations |
|---|---|
| /, /shop, /product/[slug] | 3.1; bag actions 3.2 |
| /editorial, /editorial/[slug], /heritage | 3.1 |
| /atelier | 3.1, 3.3 |
| /bag, /checkout, /order-confirmation | 3.2, payment HTTP endpoints |
| /account/login, /account/register | auth HTTP endpoints and redemption action |
| /account and orders/measurements/wishlist/preferences | 3.2, 3.3 |
| /policies and five policy slugs | getPolicy |
| /admin/login | auth login and 2FA endpoints |
| /admin/overview, /admin/catalog and detail/new | 3.4, media signing |
| /admin/collections and lookbook details | 3.5 |
| /admin/orders, /admin/atelier and details | 3.6 |
| /admin/staging and preview catch-all | 3.7 |
| /admin/content and textile lot details | 3.7 |
| /admin/settings and currency-tax/shipping/access/audit | 3.8 |
| Global header/footer | setCurrency, getBag, getCurrencyOptions, joinArchive |
| /robots.txt, /sitemap.xml | public published metadata only; no draft/admin/private URLs |

## 5. State transitions and transaction boundaries

- Product: draft → active (publication) → archived (publication). Stock is independent of editorial status. Published references must not expose draft-only products or lots.
- Payment: pending → succeeded/failed/expired; terminal transitions idempotent. Order: awaiting_payment → confirmed → in_production/quality_check → hand_packed → dispatched → delivered; cancellation before dispatch and demo return after delivery are explicit branches. UI labels map to these canonical states; unfulfilled is a filter, not a separate conflicting state.
- Atelier: new → scheduled → in_tailoring → completed; cancellation is a proposed terminal branch. Never expose internal notes.
- Revision: draft → reviewed → approved → published; edits create new revisions and invalidate approval. Rollback creates a new publication record pointing to validated earlier revisions. Operational inventory and orders never roll back with content.
- Checkout transaction: validate quote/version, conditionally reserve stock, create order with price snapshot and idempotency record. Payment event transaction: deduplicate event, validate order/amount/currency, transition payment and order, consume reservation, append outbox. Late success after expiry must enter a reconciliation state rather than oversell. External network calls happen outside DB transactions.
- Publication transaction: compare expected version, validate approval and referenced published set, update pointers and audit record; invalidate Next.js cache after commit with retry on failure.

## 6. Files and implementation order

```text
src/app/api/
  auth/{login,register,logout,magic-link,verify}/route.ts
  auth/2fa/verify/route.ts
  payments/{razorpay,stripe}/route.ts
  webhooks/{razorpay,stripe}/route.ts
  media/sign/route.ts
src/features/
  auth/  catalog/  inventory/  collections/  orders/
  atelier/  content/  publishing/
  # proposed additional domains within the same monolith:
  bag/  account/  settings/  notifications/
  # each domain: schemas.ts, queries.ts, actions.ts, service.ts as needed
src/lib/{db,auth,cloudinary,payments,email}/
src/models/
src/emails/
tests/{unit,integration,e2e}/
```

Braces are shorthand, not literal directory names. M1–M2: fixture queries and UI contracts. M3: database, auth, catalog reads, bag, checkout and simulated payment services. M4: admin catalog, fulfillment, settings and audit. M5: editorial/customer/Atelier queries and actions. M6: revisions, preview, approval and publication. M7: integration/security tests, deployment and demo reset. Keep fixture and database implementations behind consistent DTOs.

## 7. Verification checklist

- [ ] Every HTTP handler and action rejects invalid input and unauthorized calls; ownership tests cover guessed IDs.
- [ ] Admin 2FA, session expiry/revocation, role changes and last-founder protection tested.
- [ ] Guest bag/order scope and account merge tested; no private data in public caches.
- [ ] Concurrent stock reservation, expiry, stale quote and duplicate payment events tested.
- [ ] Payment amount/currency mismatch and late success reconciliation tested.
- [ ] Draft isolation, stale edit conflict, approval invalidation, rollback and cache refresh tested.
- [ ] Media signature scope, asset verification and referenced asset retention tested.
- [ ] Order and Atelier state transitions reject invalid transitions; notifications deduplicate.
- [ ] Synthetic data only; test inbox allowlist, redacted logs, no real payments or live shipping.
- [ ] Public DTOs include required editorial images, lot metadata and currency without private fields; frontend error states remain accessible.

## 8. Decisions and limitations

This is a planned contract, not executable backend code or a verified OpenAPI implementation. Existing six documents are unchanged. Operation names, DTO fields, role defaults, state refinements, outbox and extra feature folders are proposed implementation decisions. No new public HTTP routes are required beyond the 11 already planned. Hosting, package versions, exact session/2FA libraries and production integrations remain unverified or deferred. Real customer data, real payments, legal invoices, actual customs filing and unsolicited messaging are outside the demo scope.
