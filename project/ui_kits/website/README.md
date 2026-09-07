# UI kit — Website (institucional, one page)

Recreation of the Amigos de Patas institutional site. Section order follows the structural reference (Camélia Estética Animal), with the entire visual identity replaced by the Amigos de Patas palette, type and logo motifs.

Open `index.html`.

## Files

| File | Contents |
| --- | --- |
| `Header.jsx` | Sticky translucent header with logo lockup, anchor nav and amber CTA. Also exports `Section`, the shared section shell (ground colour + container). |
| `Hero.jsx` | Navy-gradient hero with paw field, 4:5 photo slot. Also `StoryBlock`, the alternating text/photo block used by the five narrative sections. |
| `Services.jsx` | Ribbon + heading + eight `ServiceCard`s (auto-fit grid) + CTA. |
| `Testimonials.jsx` | Four quote cards with the placeholder disclaimer; `Instagram` grid of 1:1 slots. |
| `Contact.jsx` | `Faq` accordion, `ClosingCta` on sky, `MapSection` (full-bleed Google Maps embed + address/WhatsApp/hours card), navy `Contact` block, and `Footer`. |
| `QuoteModal.jsx` | Two-step orçamento dialog: form → WhatsApp handoff. |

## Interactions

- Header nav anchors scroll to `#servicos`, `#sobre`, `#depoimentos`, `#contato`.
- Every CTA (hero, serviços, closing, contato, header) opens the orçamento dialog.
- The dialog's "Pedir orçamento" switches to the confirmation state with the WhatsApp button; the scrim and the × close it.
- FAQ rows expand one at a time by click; the first is open on load.
- The map is a live Google Maps embed centred on Queimados — RJ (no API key needed); swap the `q=` parameter for the real street address once confirmed.

## Deliberately blank

Photography, the street address, opening hours and the team section (no team photos or names were supplied). Each renders as a labelled slot rather than a guess.
