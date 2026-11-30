# Madinah Dates — design brief

## Business and routes
Madinah Dates imports and exports Saudi dates for wholesale, retail, hospitality and gift buyers. Routes: `/` home; `/varieties` range; `/company` company profile; `/export` export services; `/contact` inquiry; `/order` online order; `*` not found. The order module is a quote/cart request, not a checkout: no inventory, prices, payment provider, payment processing or backend have been supplied. No unsupported claims, prices, contact details or operating history are invented. Inquiry and order UI validate and confirm locally; neither can deliver submissions without a backend.

## Palette and type
Warm cream surfaces, date-brown ink and deep brown export band; muted ochre for the primary inquiry action. All color, font, spacing, radius, shadow and motion values live in `src/theme.css`, never component literals. Fraunces headings pair with IBM Plex Sans body and labels. Arabic is supported in the wordmark and appropriate content direction. One light scheme.

## Shell
A slim top bar places the mark at left, the five requested routes plus online order in the middle and an inquiry action at right. On narrow screens navigation collapses to a keyboard-operable menu with an explicit close. Footer is a compact contact/inquiry prompt and photo credits; no unsupplied contact details.

## Brand mark
`src/components/Brand.tsx` pairs a simple palm-frond glyph with the Madinah Dates wordmark. Icons use Lucide, stroke width 2. Favicon is a plain date-brown palm-like monogram, not a logo trace.

## Imagery
Photographic dates and trade subject matter: a close Medjool hero, product variety photographs, packing and freight. No generic handshake imagery. Images have explicit dimensions and below-fold images lazy-load.

## Voice
Specific, buyer-facing English with restrained Arabic presence. No invented testimonials, prices, awards, statistics, contact details or business credentials. Competitor research informed broad category conventions only; no competitor copy or branding is reused.
