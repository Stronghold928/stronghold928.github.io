# TODO

## Commercial — before this ships

- **Formspree endpoint.** `src/pages/commercial/bid-request.astro` points at
  `https://formspree.io/f/REPLACE_ME`. The form is inert until this is a real
  endpoint. The residential quote and contact forms each have their own; this is
  deliberately a third so commercial enquiries stay separable.
- **Bonding capacity and insurance limits.** `capabilities` in
  `src/data/commercial.ts` renders `value: null` as "Available on request".
  Replace with real figures once confirmed. Do not invent one.

## ADU page — still open

`src/pages/services/adu-flagstaff-az.astro` is live and linked. Three
`{{TODO-DEREK}}` strings remain in the `TODO` object at the top of the file:
cost ranges, schedule from our own jobs, and a completed ADU we can name or
photograph. None of them make the page wrong, which is why it shipped, but the
cost section reads as unfinished next to the kitchen and home addition pages.

Everything the page says about the City's ADU Model Plans Library and about
Flagstaff's ADU standards is sourced from the City program page, cited in a
comment at the top of the file. The City does not publish review times for the
same-as review, so neither do we — that number has to come from our own permit
history. Re-check the City page before editing that section; the program
launched in January 2026 and the plan library is still growing.

## Commercial — planned

- **Case studies.** Completed commercial jobs exist but have no usable
  photography. Plan is a `commercial-projects` content collection with a
  text-led card (sector, city, square footage, duration, occupied or not,
  scope, outcome, year), kept separate from the `projects` collection because
  the residential card requires an `afterImage` to render.
- **Ground-up commercial construction.** A fourth service line in
  `src/data/commercial.ts`. Deliberately absent from the launch set, not an
  oversight.
- **Sector pages.** Office and retail are currently named sections on the
  tenant improvement page. They earn their own pages once a case study backs
  each one — five thin sector pages competing with each other is worse than
  two good sections.

## Adding a service area

Add an entry to `src/data/service-areas.ts` and everything else follows: the
`[city].astro` dynamic route generates the page, and the nav dropdown, footer,
service areas index, contact sidebar, capabilities page, and sitemap all read
from the same array.

`buildingNotes` and `faqs` are required and are most of what makes a city page
worth having. A new city added without them builds fine and reads as filler.
Write them to the same standard as the existing twelve: climate, terrain,
permitting authority, and housing stock, which are facts about the place, and
nothing that asserts a project, a client, a job count, a price, or a timeline
we have not actually published. The FAQs are rendered *and* serialised into
FAQPage schema, so a placeholder answer goes in front of Google, not just a
visitor.

## Adding a commercial service line

Same pattern — add an entry to `commercialServices` in `src/data/commercial.ts`
and the `commercial/[slug].astro` route, hub, nav dropdown, footer, and
capabilities page all pick it up.

## City lists that are hardcoded

These do **not** read from `service-areas.ts` and need updating by hand: the
`areaServed` block in `src/layouts/Layout.astro`, the coverage answers in
`src/pages/faq.astro` and `src/data/services.ts`, and the sidebar note and meta
descriptions on `src/pages/quote.astro` and `src/pages/service-areas/index.astro`.

## Nav breakpoint

The bar is: bold Services label, Residential and Commercial dropdowns,
Projects, About, phone, and Request a quote. It collapses to the hamburger at
1120px. `NAV_COLLAPSE_PX` in `src/components/Nav.astro`'s script and the
`@media (max-width: 1120px)` query in its styles must stay in step. Service
Areas, Design and Contact were dropped from the bar in Dec 2026 and are linked
from the footer only.

## Design tool on the homepage

Design left the nav in Dec 2026. Derek wants it moved onto the main front page.
The homepage has a small "Free Tool" callout (`.design-callout` in
`src/pages/index.astro`) linking to `/design/`. Next step: promote it higher on
the page or embed the start of the questionnaire there.
