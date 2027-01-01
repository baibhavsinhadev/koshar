# KOSHĀR — Complete design identity

## Brand
Wordmark: KOSHĀR (spaced header treatment K O S H Ā R). Technical identifiers: KOSHAR/koshar. Fictional luxury Indian clothing house centered on handloom textiles, drape, restraint and editorial storytelling. Example campaign: Edition 01 — The Gangetic Drape. Origin signature: DESIGNED IN INDIA — WOVEN IN BIHAR, UP & JHARKHAND (fictional brand copy, not verified sourcing).

## Color system
| Token | Hex | Role |
|---|---|---|
| Primary Canvas | #F4EFE6 | Main canvas, solid sticky header |
| Primary Ink | #1A1918 | Headlines, body, navigation |
| Secondary Neutral | #D8CFC2 | Quiet surfaces, separators |
| Signature Accent | #23303D | Indigo Vat primary CTA, selected states |
| Hardware & Foil | #9A8462 | Decorative hardware, foil and details |

```css
:root {
  --canvas: #F4EFE6;
  --ink: #1A1918;
  --neutral: #D8CFC2;
  --signature: #23303D;
  --foil: #9A8462;
}
```
Use ink for essential text; verify contrast before using muted colors. No additional brand colors are finalized. Functional error/success states must remain distinguishable without color alone.

## Typography
- Primary wordmark and headlines: high-contrast editorial serif.
- Body copy and storytelling: humanist sans-serif.
- Technical specifications, lot codes and tags: monospace.
- Suggested, not approved: Bodoni Moda, Source Sans 3, IBM Plex Mono; load with next/font.
- Use concise headlines, restrained tracking and comfortable body line height. Policy reading width 680px and line height 1.7.

## Spacing and layout philosophy
The 60% whitespace rule is an editorial composition guideline, not a literal requirement for every screen. Use asymmetric editorial grids, wide margins, deliberate negative space and micro-copy discipline. Shop gallery: 2–3 columns, 80px desktop gutters, responsive reduction on smaller screens, 3:4 garment images. Keep commerce forms and admin tables predictable. Proposed responsive spacing scale: 4/8/12/16/24/32/48/64/80/96px; validate during implementation.

## Art direction
Full-bleed campaign photography; full-silhouette drape shots; macro raw silk weave and loom textures; documentary craft imagery; diptychs and staggered spreads. Use licensed or original demo assets and accurate credits. Heritage chapters reference Bhagalpur/Jharkhand wild Tussar, Varanasi/Avadh handloom and natural dye vats as fictional brand narrative. Do not claim verified suppliers or artisan relationships.

## Global shell
Transparent-to-canvas sticky header; centered spaced wordmark; left Shop/Editorial/Heritage/Atelier; right currency, account and bag count. Full-screen mobile drawer, no promotional banners. Three-column quiet footer with client care, Join the Archive input and origin signature.

## Page composition
- Home: full-bleed campaign hero and ghost CTA, centered thesis, asymmetric featured trio, 50/50 heritage split, horizontal lookbook.
- Shop: curator note, piece count, whisper text filters, subtle sort, garment cards with secondary drape view; no sale badges or ratings.
- Editorial: chapter essay/credits, full-bleed and diptych spreads, View Pieces drawer.
- PDP: vertical image stack/lightbox, sticky specification panel, serif title, monospace lot code (LOT 01 // HANDLOOM TUSSAR), XS–XXL/custom Atelier, Indigo Vat Add to Bag, size guide, provenance accordions and curated pairing.
- Heritage: documentary hero, alternating regional chapters, loom-to-garment timeline.
- Atelier: editorial service explanation, quiet consultation and synthetic measurement forms, clear diagrams.
- Bag: itemized drawer/page, packaging note (raw cotton-canvas garment bag and 600 GSM debossed box, fictional), summary and checkout CTA.
- Checkout: wordmark-only header, return to bag, calm form sections, sticky summary.
- Confirmation: architectural receipt, monospace reference, production/dispatch timeline, care and concierge callout.
- Account: minimal auth card, dashboard tabs, quiet wishlist grid.
- Policies: narrow editorial document, sticky anchor sidebar and icon-free garment care matrix.

## Admin visual identity
Share typography and color tokens but prioritize dense, readable operational layouts over editorial whitespace. Restricted login card; KPI strip; searchable data tables; status tabs; editor drawers; drag-and-drop organizers; staging toolbar with desktop/mobile and draft/live controls; preview canvas; approval checklist; structured CMS and settings forms. Use text labels alongside status indicators and accessible drag alternatives.

## Motion and interaction
Motion and Lenis for restrained editorial transitions, image reveals and smooth scrolling. Preserve native behavior for checkout and dialogs; support reduced motion, keyboard navigation, touch equivalents for hover, focus trapping and restoration. Proposed durations: 150–250ms for controls, 300–600ms for editorial reveals; tune after testing. Avoid excessive parallax, blocking intros and layout shifts.

## Copy and accessibility
Short intentional copy; no promotional clutter, false scarcity or invented reviews. Keep sizing, shipping, duties and returns clear. Use meaningful alt text, semantic headings, accessible labels and visible focus. Test mobile, tablet and desktop; verify contrast and zoom behavior. Sample legal, packaging and sourcing statements must be visibly identified as fictional.
