# Tellyscope Aircheck Compass

Build a polished, simple marketing website for a UK technology/media solutions startup called tellyscope. This is a public-facing landing page, not the monitoring dashboard. The business verifies TV advertising: it detects which advert creative actually aired, on which channel and at what time, compares actual broadcasts with planned spots, and helps identify wrong creative versions using audio fingerprinting plus video/frame matching and on-screen phone-number verification.

Brand/logo: the user supplied a square tellyscope logo image in the chat: black background, a dark navy television/play icon with teal broadcast waves, and the word “tellyscope” in dark navy/teal. Incorporate this supplied logo if it is available in project attachments. Preserve its proportions and do not recreate it as a different logo. If the image is not available as an asset, make a clean temporary typographic wordmark in the same navy/teal style and make the logo easy to replace later. Use a visual system inspired by the logo: near-black/navy, deep blue, bright teal/cyan accents, white/off-white surfaces, subtle gradients and fine grid/scanline details. Premium B2B SaaS / broadcast technology look, modern and restrained, excellent spacing and typography, responsive on mobile and desktop. Avoid generic stock-photo business people.

Build a complete single-page site with:
- Header: logo, navigation links “How it works”, “Solutions”, “About”, and a clear “Talk to us” CTA.
- Hero: strong headline such as “Know what aired. Not just what was planned.” Supporting copy that explains verifying the exact TV advert, channel, time and creative version. Primary CTA “Discuss a pilot”; secondary CTA “How it works”.
- Hero visual: an elegant dark broadcast-monitoring interface mockup with channel rows, timestamps, advert creative thumbnails, phone-number/version labels, match confidence and a teal status indicator. Clearly illustrative demo data, not claims of live monitoring. Avoid fabricated performance statistics.
- Trust/positioning strip with short points: “Broadcast verification”, “Creative-level matching”, “Evidence-backed reporting” (do not invent customers, certifications, coverage, or quantified accuracy).
- How it works section with three steps: Monitor broadcasts; Match the exact creative using audio and video evidence; Review verified events and exceptions.
- Solutions section for advertisers, performance/DRTV teams, and agencies/media teams.
- Features section: channel and timestamp logging, creative-version/phone-number verification, planned-vs-actual comparisons, evidence clips/frames, exceptions and monitoring-gap reporting.
- About/why tellyscope: independent, evidence-led TV advertising verification; make no unsupported claim that the platform is already fully operational or covers all UK channels.
- CTA/contact section. Use a working mailto link to hello@tellyscope.co.uk only if needed as a placeholder; do not imply the mailbox exists. Prefer a simple contact form UI with name, work email, company and message fields; since there is no backend yet, make it clear it is a demo form and implement client-side validation plus a friendly “Thanks — this demo form isn’t connected yet. Please contact us directly once contact details are configured.” Avoid sending data anywhere.
- Footer with privacy/terms placeholders that do not falsely imply published legal documents.

Design requirements: visually impressive, slick, credible, restrained, crisp typography, polished hover/focus states, accessible contrast, responsive navigation, subtle motion only if reduced-motion settings are respected. Use icons and CSS visuals rather than unrelated stock imagery. Keep content concise and specific to TV ad verification. Use sensible SEO title and description. No authentication, no database, no paid integrations, no fake customer logos, no fabricated testimonials, no fabricated metrics. This is a first website prototype and should be easy to iterate.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7d075f2e-0eea-4a06-9bd7-14a66cc8f074).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
