# KOSHĀR — Engineering and design rules

## What to use
- Next.js App Router and strict TypeScript; server-first rendering and small interactive client islands.
- Tailwind and semantic CSS variables from Design.md; restyle accessible shadcn/ui primitives.
- Motion and Lenis only where they improve editorial storytelling; reduced-motion fallback and native scrolling for transactional forms.
- next/font; optimized responsive Cloudinary assets, explicit image dimensions and lazy loading below the fold.
- Mongoose schemas, domain services, validated inputs and explicit data transfer objects.
- Established password hashing/session libraries, secure cookies, server-side authorization and admin 2FA.
- Integer minor-unit money values, server-side pricing, explicit currency and immutable order snapshots.
- Atomic stock changes, idempotent payment simulation, validated order state transitions.
- Versioned editorial content, authorized preview, approval, cache invalidation and rollback.
- Synthetic seed data, test-only payment and messaging adapters, sample legal and provenance labels.
- Semantic HTML, keyboard navigation, focus management, accessible dialogs, visible focus, readable contrast and responsive layouts.
- Git commits by coherent feature; lint, typecheck, unit/integration tests and end-to-end checks before merge.
- Reusable components and documented interfaces; loading, empty, error and success states.

## What to avoid
- Generic template aesthetics, unnecessary gradients/shadows, promotional banners, sale badges and star ratings.
- Fixed desktop gutters on mobile, forced whitespace that obstructs checkout, hover-only controls, scroll hijacking and excessive motion.
- Using foil or low-contrast neutrals for essential small text without contrast verification.
- Putting database credentials, secrets, privileged models or admin decisions in client code.
- Trusting client-supplied roles, prices, stock counts, payment status or ownership identifiers.
- Custom cryptography, plaintext passwords, unbounded queries, unsanitized rich HTML or logging sensitive data.
- Publishing drafts by accident, public preview caches, or mixing editorial revisions with live order/inventory state.
- Real payments, real customer measurements/addresses, real card details, unsolicited messages or misleading sourcing and legal claims.
- Premature microservices, unnecessary libraries, duplicated business logic and speculative abstractions.
- Committing .env files, test secrets, generated build output or unlicensed media.

## Definition of done
A feature is complete when its expected behavior and failure states work, authorization is enforced, responsive and keyboard behavior is checked, relevant tests pass, and demo limitations are documented. A visually finished screen alone is not completion.
