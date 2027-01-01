# KOSHĀR — Architecture

## 1. App flow and architecture
Use a modular monolith: one Next.js App Router application, one repository, shared MongoDB database and separate public/admin route groups. Server Components by default; Client Components for interactive islands. Server Actions for internal mutations, Route Handlers for HTTP APIs and simulated webhook endpoints. Domain services own business rules; validate at trust boundaries.

```mermaid
flowchart TD
  A[Public storefront] --> C[Server actions and route handlers]
  B[Private admin] --> C
  C --> D[Validation, session and authorization]
  D --> E[Domain services]
  E --> F[Mongoose and MongoDB]
  E --> G[Cloudinary media]
  E --> H[Simulated payment adapters]
  E --> I[Test email and notification adapters]
```

### Workflows
- Publication: edit draft → validate → preview authorized revision → approve → atomically update published reference → invalidate relevant cache → public render. Rollback changes the published reference to an earlier valid revision. Never cache private previews publicly.
- Commerce: discover → select variant → bag → server reprice and check stock → reserve stock with expiry → simulated checkout → idempotent order/payment transition → fulfillment → customer tracking. Release expired reservations; prevent overselling using atomic updates/transactions.
- Atelier: synthetic request → admin inbox → scheduled → in tailoring → completed.
- Authentication: register/login → secure server session → authorized account or admin operation → logout/revocation. Admin 2FA and server-derived roles; enforce ownership and permissions at data access.

### Data model
| Entity | Key relationships / invariants |
|---|---|
| User, Session, Role | Customer ownership; founder/editor/fulfillment permissions; expiring revocable sessions |
| Product, Variant | Unique SKU, size, stock, status; product links textile lots and media |
| TextileLot | Origin, composition, GSM, care, synthetic provenance |
| Collection, Campaign | Ordered products, spreads, garment hotspots |
| ContentRevision, Publication | Immutable revision, page key, author, approval, published pointer |
| Bag, Wishlist | Customer/session ownership, variant references |
| Order, Payment, Shipment | Immutable item/price/currency snapshots; unique payment event ID; tracking state |
| AtelierInquiry | Synthetic measurements, appointment, notes, status |
| Settings, AuditEvent | FX/tax/shipping rules; actor, action, target and timestamp |

Store monetary amounts as integer minor units and explicit currency; use explicit rounding rules and rate snapshots. Use unique indexes for SKUs and idempotency keys; timestamps and pagination for tables. MongoDB transactions require a supported replica set deployment. Keep operational inventory/orders separate from editorial revision data.

## 2. Folder and file structure
```text
koshar/
  public/
  src/
    app/
      (storefront)/
        layout.tsx
        page.tsx
        shop/page.tsx
        editorial/page.tsx
        product/[slug]/page.tsx
        heritage/page.tsx
        atelier/page.tsx
        bag/page.tsx
        account/page.tsx
        policies/[slug]/page.tsx
      (checkout)/
        layout.tsx
        checkout/page.tsx
        order-confirmation/page.tsx
      (admin)/admin/
        login/page.tsx
        (protected)/
          layout.tsx
          overview/page.tsx
          staging/page.tsx
          catalog/page.tsx
          collections/page.tsx
          orders/page.tsx
          atelier/page.tsx
          content/page.tsx
          settings/page.tsx
      api/
        auth/
        payments/
        webhooks/
      layout.tsx
      globals.css
      error.tsx
      not-found.tsx
    components/
      ui/
      shared/
      storefront/
      editorial/
      commerce/
      admin/
    features/
      auth/
      catalog/
      inventory/
      collections/
      orders/
      atelier/
      content/
      publishing/
    lib/
      db/
      auth/
      cloudinary/
      payments/
      email/
    models/
    hooks/
    stores/
    styles/
    types/
    config/
    emails/
  tests/
    unit/
    integration/
    e2e/
  scripts/
    seed.ts
  docs/
  .env.example
  .gitignore
  next.config.ts
  tsconfig.json
  package.json
```
Within each feature, colocate schemas, services, queries, actions and feature-specific tests. Keep models server-only; prevent secrets and private fields from crossing client boundaries. Add loading/error boundaries per route as needed.

## 3. Technology stack
| Layer | Selected technology |
|---|---|
| Framework | Next.js App Router, TypeScript |
| Styling | Tailwind CSS, custom CSS design tokens |
| UI | shadcn/ui primitives restyled for KOSHĀR |
| Motion | Motion (Framer Motion), Lenis |
| Fonts | next/font |
| Database | MongoDB, Mongoose ODM |
| Auth | Custom session/auth orchestration using established security libraries |
| Publishing | Custom draft/live revision system |
| Media | Cloudinary image/video CDN |
| Payments | Razorpay + Stripe adapter interfaces; simulated by default |
| Email | Resend + React Email; test delivery |
| Hosting | Vercel and MongoDB Atlas proposed, not finalized |

Proposed supporting libraries: Zod, React Hook Form, Zustand, TanStack Table, dnd-kit, Recharts, Lucide React, Vitest and Playwright. Adopt only as needed. Use Node runtime for Mongoose-dependent operations. Pin compatible package versions after initialization; versions and hosting quotas have not been verified.

## 4. Security and reliability
Server-only secrets; secure HttpOnly cookies, appropriate SameSite/CSRF protections, established password hashing, rate limits, session expiry and revocation. Use server-side RBAC, object ownership checks, safe media upload validation and audit events. Validate every input; sanitize any rich content. Avoid logging credentials or personal data. Demo payment adapters must never collect real card or bank details. Use fictional customer data and controlled email recipients. Test permission denial, replayed payment events, stock races and draft isolation.
