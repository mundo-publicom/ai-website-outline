# SiteReady — Phase 1

A guided onboarding experience that takes a small business owner from
_"I need a website"_ to _"here is everything we know about your business, and
here is the website we recommend building."_

Phase 1 is **frontend only**. There is no AI, no scraping, no document parsing
and no website generation — but every place those will plug in is a single,
clearly-marked function.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## The flow

| Route         | What happens                                                              |
| ------------- | ------------------------------------------------------------------------- |
| `/`           | Landing page. One action: **Get Started**.                                 |
| `/onboarding` | Four-phase wizard: Business → Information → Goals → Plan.                   |
| `/plan`       | Processing animation, then the generated Business Website Plan dashboard.  |

The wizard screens are:

1. **Business** — name, description, category, optional location. The category
   is guessed from what the merchant types, so most people find it pre-filled.
2. **Information** — how they want to give us more: start from scratch
   (recommended, and the fastest), an existing website URL, or file uploads.
   Choosing scratch skips the follow-up screen entirely.
3. **Goals** — multi-select, with a prominent _"I'm not sure — recommend it for
   me"_ that most merchants will take.
4. **Add-ons** — Website (on by default), Business tools, Marketing plan.

Answers persist to `localStorage`, so going back — or closing the tab — never
loses anything.

## Where phase 2 plugs in

Everything the merchant tells us collapses into one `MerchantProfile`.
Everything we tell them back is one `WebsitePlan`. Four functions sit between
them, and each is the whole seam:

| Seam                                    | Today                                       | Phase 2                                |
| --------------------------------------- | ------------------------------------------- | -------------------------------------- |
| `requestPlan()` in `lib/plan-engine.ts` | Runs the local rule-based blueprint engine  | `POST /api/plan` to the AI planner     |
| `analyzeWebsite()` in `lib/ingest.ts`   | Returns plausible signals after a delay     | Crawl + extract from the real site     |
| `analyzeDocuments()` in `lib/ingest.ts` | Returns plausible signals after a delay     | Parse the uploaded PDFs and images     |
| `Processing` in `components/plan/`      | Runs its stages on a timer                  | Drive the same stages from API events  |

`requestPlan` is already `async` and already returns the final shape, and
`/plan` fires it *alongside* the processing animation rather than after it — so
a slower real API simply extends the screen that is already there.

Uploaded files never leave the browser in phase 1; only their metadata is kept.

## Layout

```
src/
  app/
    page.tsx              landing
    onboarding/page.tsx   wizard
    plan/page.tsx         processing → dashboard
  components/
    common/               SelectCard, Logo, shared motion tokens
    landing/              hero, how-it-works, example, CTAs
    onboarding/           wizard shell, progress rail, step frame, steps/
    plan/                 dashboard sections, brief dialog, build CTA
    ui/                   shadcn/ui
  lib/
    types.ts              MerchantProfile and WebsitePlan
    catalog.ts            categories, goals, add-ons + category guessing
    plan-engine.ts        the recommendation blueprints (phase 2 seam)
    ingest.ts             website + document analysis (phase 2 seams)
    onboarding-store.tsx  persisted merchant answers
    wizard.ts            step machine and validation
```

## Design notes

- Warm paper background, ink text, a single evergreen accent. Low chroma
  everywhere else, so it reads as a calm business tool rather than a generic AI
  dashboard.
- Large selectable cards replace radios, checkboxes and selects throughout.
- Every choice has a recommended default; nothing asks the merchant a technical
  question.
- Motion is short and eased-out — mostly opacity and a few pixels of travel —
  and respects `prefers-reduced-motion`.
