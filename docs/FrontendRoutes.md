# KOSHĀR — Planned Routes

Next.js App Router route inventory. Route groups in parentheses organize layouts without changing URLs. Dynamic segments in brackets are parameters. All paths below are planned, not implemented. Supporting detail routes are proposed additions within the existing 20 page groups.

## 1. Public storefront

| URL | Access | Purpose |
|---|---|---|
| `/` | Public | Flagship showcase |
| `/shop` | Public | Shop All; category, sort, search and pagination via query parameters |
| `/editorial` | Public | Campaign index / featured editorial |
| `/editorial/[slug]` | Public | Campaign chapter and garment hotspots |
| `/product/[slug]` | Public | Product detail, size guide, provenance and pairing |
| `/heritage` | Public | Regional craft stories and timeline |
| `/atelier` | Public | Bespoke service and synthetic inquiry form |
| `/bag` | Public | Shopping bag |
| `/checkout` | Public / guest | Simulated checkout |
| `/order-confirmation` | Order owner or scoped guest session | Receipt and status; never expose arbitrary order data |
| `/account` | Customer | Dashboard |
| `/account/login` | Public | Customer login |
| `/account/register` | Public | Customer registration |
| `/account/orders` | Customer | Order history |
| `/account/orders/[id]` | Order owner | Order detail and tracking |
| `/account/measurements` | Customer | Synthetic saved measurements |
| `/account/wishlist` | Customer | Saved pieces |
| `/account/preferences` | Customer | Addresses and currency preferences |
| `/policies` | Public | Client care index |
| `/policies/shipping` | Public | Shipping and delivery |
| `/policies/returns` | Public | Returns and exchanges |
| `/policies/garment-care` | Public | Garment care matrix |
| `/policies/privacy` | Public | Sample privacy policy |
| `/policies/terms` | Public | Sample terms |

Account sections may be nested routes or tabs; nested routes are proposed for deep linking. Bag, navigation, lightbox, size guide and hotspot drawers are components, not separate routes.

## 2. Private administration

| URL | Intended access | Purpose |
|---|---|---|
| `/admin` | Admin | Redirect to overview or login |
| `/admin/login` | Public entry | Restricted sign-in and 2FA |
| `/admin/overview` | Authorized admin | Permitted KPIs and queues |
| `/admin/staging` | Founder / permitted editor | Draft/live preview and approval |
| `/admin/staging/preview/[...path]` | Preview permission | Render shared storefront using authorized draft context |
| `/admin/catalog` | Founder / permitted editor | SKU table |
| `/admin/catalog/new` | Catalog write | Product creation |
| `/admin/catalog/[id]` | Catalog permission | Product editor |
| `/admin/collections` | Collection permission | Collection organizer |
| `/admin/collections/[id]` | Collection permission | Collection editor |
| `/admin/collections/lookbooks/[id]` | Editorial permission | Lookbook spread builder |
| `/admin/orders` | Fulfillment permission | Order pipeline |
| `/admin/orders/[id]` | Fulfillment permission | Order details and tracking |
| `/admin/atelier` | Atelier permission | Inquiry inbox |
| `/admin/atelier/[id]` | Atelier permission | Synthetic inquiry details |
| `/admin/content` | Content permission | Structured CMS |
| `/admin/content/[pageKey]` | Content permission | Page block editor |
| `/admin/content/textile-lots` | Provenance permission | Lot registry |
| `/admin/content/textile-lots/[id]` | Provenance permission | Lot editor |
| `/admin/settings` | Founder / scoped permission | Settings overview |
| `/admin/settings/currency-tax` | Pricing permission | Manual FX and illustrative taxes |
| `/admin/settings/shipping` | Shipping settings permission | Zones and packaging |
| `/admin/settings/access` | Access management permission | Roles and invitations |
| `/admin/settings/audit` | Audit permission | Administrative audit log |

Roles are server-derived. Founder/editor/fulfillment are role templates; exact grants must be finalized before implementation. Publishing, pricing and access management require distinct permissions. Drawers may replace detail pages while preserving deep links.

## 3. Internal server actions (not URL routes)
- Catalog: create/update/archive product, variant stock, media order and lot assignment.
- Collections: reorder products, edit spreads and hotspots.
- Commerce: update bag, reprice, reserve/release stock, create simulated order.
- Account: update wishlist, synthetic measurements and preferences.
- Atelier: submit synthetic inquiry, update status and notes.
- CMS: save draft, approve, publish and rollback revision.
- Fulfillment: transition order, set tracking and trigger test notification.
- Settings: update FX/tax/shipping rules and role grants; write audit events.

## 4. System routes and conventions
- `/robots.txt`, `/sitemap.xml`: generated public metadata; omit admin, private and draft URLs. Keep demo deployments non-indexed if appropriate.
- `not-found.tsx`, `error.tsx`, `loading.tsx`: App Router special files, not independent URL routes.
- Use `(storefront)`, `(checkout)` and `(admin)/admin/(protected)` layouts as defined in Architecture.md. Add nested `page.tsx` files for the proposed supporting routes above.
- Example shop query: `/shop?category=kurtas&sort=price-asc&page=1`. Currency is a validated preference (INR/USD/EUR/GBP), not a separate route tree.
- Use stable public slugs for products/campaigns and opaque identifiers for private records; enforce ownership on every lookup.
- Redirect unauthenticated users to the appropriate login with a validated same-origin return path. Return appropriate forbidden/not-found responses for unauthorized resources.
- Private and draft responses must not enter public caches. Preview uses the same rendering components as live pages.
- No real customer data, merchant onboarding or live payment collection in the portfolio demo.
