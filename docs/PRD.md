# KOSHĀR — Product Requirements Document

## 1. What to build
A fictional Indian luxury handloom clothing commerce platform combining an editorial storefront, customer account, bespoke Atelier service and private business administration. The portfolio must demonstrate connected end-to-end workflows, not merely static screens. Use synthetic products, customers, provenance and orders; identify the site as a demonstration.

## 2. Scope finalization
20 page groups: 11 public/customer and 9 administrative. Policy subpages and account tabs belong to their respective groups. All groups are retained; advanced integrations are phased. No real commerce, real customer measurements, live payment collection or actual shipping is required.

## 3. Customer features
| Page | Required components and behavior |
|---|---|
| Home — Flagship Showcase | Full-bleed campaign hero, edition title, ghost Explore Collection CTA; brand thesis with generous whitespace; asymmetric featured trio of silhouette and weave imagery; 50/50 heritage teaser; horizontal editorial lookbook strip. |
| Shop All | Edition heading, curator note, piece count; All/Kurtas/Dhotis/Sets filters; featured and price sorting; asymmetric 2–3-column gallery, 3:4 imagery, alternate drape image, title, fabric and price; no ratings or sale badges. |
| Campaign Editorial | Chapter title, essay, photo credits, staggered spreads and diptychs; View Pieces drawer linking exact garments to each frame. |
| Product Detail | Vertical image stack, texture macros and accessible lightbox; sticky purchase panel with active currency, lot code, description, XS–XXL and custom Atelier trigger; size/drape guide in cm/inches; provenance, composition/GSM, care and shipping/duties accordions; two-piece pairing row. |
| Heritage | Documentary hero; Bhagalpur/Jharkhand Tussar, Varanasi/Avadh handloom and natural dye chapters; loom-to-garment timeline. |
| Atelier | Bespoke service overview; demo consultation form with name, contact, mode, date/time and garment interest; optional chest, shoulder, waist, outseam and height fields with measurement diagrams. Synthetic submissions only. |
| Bag | Slide-over and dedicated page; thumbnail, title, size, lot, quantity, remove; packaging note; subtotal, estimated shipping/duties and checkout CTA. |
| Checkout | Wordmark-only header, return to bag; contact, domestic/international address, shipping and simulated payment sections; sticky summary with currency-locked totals and illustrative GST/duties; guest checkout. |
| Order Confirmation | Receipt, reference, timestamp; confirmed → quality check → hand-packed → dispatched tracker; care and simulated concierge links. Distinguish pending and failed payments. |
| Account | Login/register/magic-link option; order history, tracking and sample invoices; saved synthetic measurements, wishlist, addresses and currency preferences. |
| Client Care & Policies | Shipping, returns, garment care, privacy and terms; 680px reading measure, 1.7 line height, anchor navigation; typographic care matrix for Tussar, cotton and indigo. Clearly marked sample policies. |

### Global shell
Sticky transparent-to-canvas header with centered K O S H Ā R wordmark, Shop/Editorial/Heritage/Atelier links, INR/USD/EUR/GBP switcher, account and bag count. Full-screen mobile navigation with no promotions. Three-column footer with client care, Join the Archive newsletter and fictional origin signature. Discreet search is a proposed enhancement.

## 4. Admin features
| Page | Required components and behavior |
|---|---|
| Admin Login | Restricted email/password and 2FA; server-derived Founder/Editor/Fulfillment role. |
| Overview | Revenue by currency, active orders, pending Atelier inquiries, low-stock SKUs; recent orders/dispatch queue and inventory alerts. |
| Staging Review | Draft/live, desktop/mobile and INR/USD preview; actual shared storefront rendering; copy/images/pricing checklist; guarded publish; version history and rollback. |
| Catalog | Search/filter SKU table, size stock, lot, category, currency prices and draft/active/archived status; product editor with fabric metadata and image reordering. |
| Collections & Lookbook | Drag-and-drop product sequencing; spread composer with full-bleed/diptych layouts and garment hotspots. |
| Orders & Fulfillment | All/unfulfilled/in production/dispatched/delivered/returns views; order drawer, sample customs declaration, tracking and simulated notification triggers. |
| Atelier Inquiries | Inbox/status board (new/scheduled/in tailoring/completed); synthetic measurement and tailor notes card. |
| Content & Provenance CMS | Structured home, heritage, care and policy block editor; reusable textile lot registry linked to products. |
| Settings & Access | Manual FX/tax matrix, illustrative duties, shipping zones, packaging rules, role permissions and audit log. |

## 5. Acceptance criteria
- Draft changes are invisible to public visitors until authorized publication; rollback restores a prior revision.
- Product, variant, stock, lot and collection relationships remain consistent.
- Bag handles invalid stock and price changes; server calculates totals; simulated payment is idempotent.
- Admin order changes appear in the customer tracking view.
- Atelier demo requests appear in the admin inbox and support status changes.
- Role checks protect every sensitive server operation.
- Responsive, keyboard-accessible interfaces; meaningful loading, empty, error and success states.
- Demo data reset is documented; no real personal or financial information required.

## 6. Integration boundaries
Functional: catalog, inventory, CMS, staging, account, authorization, bag, order logic, admin and synthetic Atelier workflow. Simulated: payment, dispatch, invoices, customs, tax, WhatsApp, consultation and newsletter delivery. Email may use a controlled test inbox. Cloudinary may use permitted demo assets. No live merchant onboarding. Live FX and production integrations are deferred. Brand name, sourcing and legal claims are not verified.
