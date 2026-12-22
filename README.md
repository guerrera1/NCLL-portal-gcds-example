# NCLL Portal — GC Design System demo

A representative, interactive redesign concept for the public entry, portal home, and a multi-step application journey. It is not the official NCLL Portal and does not reproduce authenticated pages.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL Vite prints. The home page offers an unmistakable demo entrance; no credentials are requested.

## Demo journey

- `/` — public demo entry
- `/portal` — sample portal dashboard
- `/applications/new/frequency` — choose an invented frequency-band option
- `/applications/new/general` — optional reference, preferred date, and illustrative term
- `/applications/new/contact` — synthetic applicant and contact details
- `/applications/new/technical` — illustrative bandwidth, frequency preference, environment, and power
- `/applications/new/area` — Canada-wide map with drawing and coordinate-entry alternatives
- `/applications/new/review` — review the sample application
- `/applications/new/confirmation` — simulated confirmation; nothing is sent

The application fields accept fictional entries for demonstrating validation and review only. Use fictional information. Application fields and boundary coordinates stay in page memory and are not submitted or persisted. The area map makes ordinary OpenStreetMap tile requests for the visible viewport; the tile indices identify that map view, but polygon vertices and application values are not sent. There is no geocoding or location search. The steps and fields are illustrative, not official eligibility criteria or application requirements. Frequency-band options, term labels, technical examples, and counts are placeholders, not permitted values, thresholds, or business rules. Do not enter credentials or real personal, business, or licence information.

An isolated comparison preview is available at `/map-comparison.html`. It presents two unofficial, project-specific patterns on a synthetic grid and remains separate from the application flow. It does not use OpenStreetMap tiles or geographic data.

## Live demo deployment

The `Deploy demo to GitHub Pages` workflow publishes the application from the
`guerrera1-ncll-gcds-portal-demo` branch to
`https://guerrera1.github.io/NCLL-portal-gcds-example/`. It builds the app with the repository
base path and a GitHub Pages `404.html` fallback so application routes can be opened or refreshed
directly. The separate comparison preview is excluded from the deployed site. The default branch
is not used for deployment.

## Scope and language status

This standalone prototype uses official GC Design System React components and CSS Shortcuts, with an unofficial Leaflet map composition. It contains no production authentication, application records, backend, geocoder, or connection to a Government of Canada service. English copy is provided; French is not yet translated. A language control makes the incomplete French status explicit rather than presenting English as a finished translation.

## Source notes

- OpenStreetMap tile URL: https://tile.openstreetmap.org/{z}/{x}/{y}.png
- OpenStreetMap Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
- OpenStreetMap attribution and copyright: https://www.openstreetmap.org/copyright
- Leaflet 1.9.4 reference: https://leafletjs.com/reference-1.9.4.html
- GCDS React installation: https://design-system.canada.ca/en/start-to-use/develop/react/
- GCDS header: https://design-system.canada.ca/en/components/header/
- GCDS footer: https://design-system.canada.ca/en/components/footer/
- GCDS stepper: https://design-system.canada.ca/en/components/stepper/
- GCDS input: https://design-system.canada.ca/en/components/input/
- GCDS date input: https://design-system.canada.ca/en/components/date-input/
- GCDS select: https://design-system.canada.ca/en/components/select/
- GCDS radios: https://design-system.canada.ca/en/components/radios/
- GCDS card: https://design-system.canada.ca/en/components/card/
- GCDS grid and container: https://design-system.canada.ca/en/components/grid/
- GCDS CSS Shortcuts: https://design-system.canada.ca/en/css-shortcuts/
- Accessibility guidance: https://design-system.canada.ca/en/accessibility/

Installed component and React wrapper version: `@gcds-core/components` and
`@gcds-core/components-react` 1.9.0. CSS Shortcuts: 1.2.0.
Leaflet version: 1.9.4.

The map uses the standard OpenStreetMap tile endpoint, displays linked attribution on the map,
does not prefetch tiles, and relies on browser caching. Tile availability is best-effort with no
service-level guarantee; review the tile policy and choose an appropriate provider before any
higher-volume or production deployment. `VITE_OSM_TILE_URL` and `VITE_OSM_TILE_ATTRIBUTION` can
be set together to configure another approved tile provider.

Public product context used to bound the demo: mySPECTRA is the public-facing service entry identified for the portal. The application flow follows only a sanitized, high-level outline; authenticated production pages, the 28 GHz branch, public eligibility rules, and technical limits were not verified here. The workflow is intentionally generic and does not claim exact parity.