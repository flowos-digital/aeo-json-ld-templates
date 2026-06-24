# AEO JSON-LD Templates

[![License: MIT](https://img.shields.io/badge/License-MIT-D4B483.svg)](LICENSE)
[![Schema.org](https://img.shields.io/badge/schema.org-valid-0B0B0B.svg)](https://validator.schema.org/)
[![Validate](https://img.shields.io/badge/node-validate.mjs-success.svg)](validate.mjs)

> Copy-paste JSON-LD structured-data templates tuned for **Answer Engine Optimisation**
> (AEO/GEO) — the `@graph` patterns that help AI engines and rich results parse *who you
> are, what you do, and who to trust.* Validated, commented, framework-agnostic.

## Why these are "AEO-tuned"

Generic schema snippets are everywhere. These are shaped for **AI passage extraction and
entity resolution**, which is what gets you cited:

- **Stable `@id`s** on every node so entities link to each other (Organization ↔ Person ↔
  WebPage) instead of floating free.
- **`sameAs` entity bridges** (LinkedIn, Wikidata, Crunchbase, Scholar) — the single
  strongest signal for resolving "who is this brand/person?" across engines.
- **Answer-first `FAQPage` text** that maps 1:1 to on-page copy (engines extract the
  answer as a passage).
- A combined [`templates/graph.json`](templates/graph.json) showing the whole `@graph`
  cross-referenced — the pattern to actually ship.

## Templates

| File | Type | Use on |
|------|------|--------|
| [`organization.json`](templates/organization.json) | `Organization` | Every page (site identity) |
| [`person.json`](templates/person.json) | `Person` | About / author / founder |
| [`service.json`](templates/service.json) | `Service` + `Offer` | Service & pricing pages |
| [`faqpage.json`](templates/faqpage.json) | `FAQPage` | Pages with genuine Q&A |
| [`howto.json`](templates/howto.json) | `HowTo` | Step-by-step guides |
| [`localbusiness.json`](templates/localbusiness.json) | `ProfessionalService` | Contact / location pages |
| [`graph.json`](templates/graph.json) | combined `@graph` | The cross-linked pattern to ship |

## Usage

1. Pick a template, replace the `example.com` / placeholder values.
2. Paste inside `<script type="application/ld+json"> … </script>` in your `<head>`.
3. Validate at [validator.schema.org](https://validator.schema.org/) and
   [Google Rich Results Test](https://search.google.com/test/rich-results).
4. Locally, sanity-check JSON + required keys:
   ```bash
   node validate.mjs
   ```

## Two caveats worth knowing (2026)

- **FAQ rich results were retired from Google Search (May 2026).** `FAQPage` schema still
  has **semantic value for AI extraction** — keep it where the page genuinely answers
  questions and the answers map 1:1 to visible text; drop it where it only existed to farm
  SERP chips.
- **No special "AI schema" exists.** A clean, cross-linked `Organization`/`Person`/
  `WebPage` graph *is* the spec. Don't chase invented vocabularies.

## Built by Flow.OS

Maintained by [**Flow.OS**](https://flowos.digital) — AI visibility & first-party
attribution for premium brands across Australia & APAC. Free **AI Visibility Score** at
https://flowos.digital

## License

[MIT](LICENSE). Templates are examples — validate before shipping to production.
