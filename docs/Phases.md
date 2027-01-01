# KOSHĀR — Implementation milestones

Work sequentially through dependencies; checkboxes represent deliverables, not fixed daily deadlines. Each milestone should produce a demonstrable result.

## M1 — Foundation and flagship
- [ ] 1.1 Initialize Next.js/TypeScript/Tailwind, Git, lint and environment template.
- [ ] 1.2 Configure tokens, fonts, typography, spacing and responsive grid.
- [ ] 1.3 Restyle UI primitives, buttons, drawers, dialogs and focus states.
- [ ] 1.4 Build global header, currency selector, navigation drawer and footer.
- [ ] 1.5 Build hero, thesis, featured trio, heritage teaser and lookbook strip using synthetic fixtures.
- [ ] 1.6 Add responsive imagery, restrained motion and reduced-motion fallback.
- [ ] 1.7 Verify mobile and desktop flagship; commit and capture portfolio progress.
Exit: functioning flagship and reusable visual shell.

## M2 — Commerce storefront
- [ ] 2.1 Build shop header, filters, sorting, responsive cards and alternate images.
- [ ] 2.2 Build PDP gallery/lightbox, specification panel, size guide and provenance drawers.
- [ ] 2.3 Build complementary pairings, bag drawer/page and quantity/remove interactions.
- [ ] 2.4 Build checkout layout, guest/contact/address/shipping sections and summary.
- [ ] 2.5 Build confirmation receipt, tracking timeline and failure/pending views.
Exit: fixture-driven shopping journey, no real payments.

## M3 — Data, identity and commerce services
- [ ] 3.1 Configure MongoDB/Mongoose, models, indexes and repeatable synthetic seed.
- [ ] 3.2 Implement authentication, sessions, ownership and admin RBAC/2FA.
- [ ] 3.3 Connect catalog, variants, textile lots, collections and media.
- [ ] 3.4 Implement server pricing, currency snapshots, stock reservations and expiry.
- [ ] 3.5 Implement order lifecycle, simulated Razorpay/Stripe adapters and idempotent events.
- [ ] 3.6 Connect checkout, confirmation and customer order tracking.
- [ ] 3.7 Test stock races, authorization and payment failure/replay.
Exit: persistent end-to-end simulated purchase.

## M4 — Core administration
- [ ] 4.1 Build protected admin shell/login and role-aware navigation.
- [ ] 4.2 Build overview metrics, dispatch queue and low-stock alerts.
- [ ] 4.3 Build catalog table, product editor, size matrix and image reordering.
- [ ] 4.4 Build fulfillment pipeline, order drawer, tracking and sample documents.
- [ ] 4.5 Build settings for FX, tax, shipping, packaging, roles and audit events.
- [ ] 4.6 Connect test email templates and simulated status notifications.
Exit: admin can manage products and simulated orders securely.

## M5 — Editorial, heritage and customer services
- [ ] 5.1 Build campaign chapters, masonry/diptychs and garment hotspot drawer.
- [ ] 5.2 Build heritage hero, regional chapters and loom-to-garment timeline.
- [ ] 5.3 Build Atelier overview, synthetic consultation and measurement forms.
- [ ] 5.4 Build Atelier admin inbox, status board and tailor notes.
- [ ] 5.5 Build account tabs, sample invoices, wishlist, synthetic measurements and preferences.
- [ ] 5.6 Build client care/policies, anchor navigation and garment care matrix.
Exit: all customer page groups and Atelier workflow operational.

## M6 — Advanced content and publishing
- [ ] 6.1 Build structured CMS blocks and textile lot registry.
- [ ] 6.2 Build collection organizer and lookbook spread editor with garment tags.
- [ ] 6.3 Introduce immutable revisions and published pointers; migrate editable content.
- [ ] 6.4 Build authenticated staging preview with draft/live, viewport and currency controls.
- [ ] 6.5 Implement approval checklist, guarded publication, cache invalidation and rollback.
- [ ] 6.6 Test draft isolation, concurrent edits, role permissions and preview parity.
Exit: complete draft-to-live publishing workflow.

## M7 — Quality, deployment and portfolio
- [ ] 7.1 Audit accessibility, keyboard navigation, contrast and reduced motion.
- [ ] 7.2 Optimize media, loading, SEO metadata and responsive performance.
- [ ] 7.3 Run lint/typecheck, unit, integration and Playwright journey tests.
- [ ] 7.4 Audit authorization, secrets, input validation, rate limits and demo data.
- [ ] 7.5 Deploy to selected hosting; verify environment configuration and demo reset.
- [ ] 7.6 Record storefront, admin, purchase and staging demonstrations with fictional data.
- [ ] 7.7 Write README and case study; document limitations and deferred integrations.
Exit: shareable, stable portfolio demonstration.

## Deferred production work
Live merchant onboarding, real payment processing, verified tax/customs rules, actual courier and WhatsApp integrations, real customer data, verified provenance and legally reviewed policies. These are not prerequisites for portfolio completion.
