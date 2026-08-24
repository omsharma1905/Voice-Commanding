# ShopVoice — Voice Command Shopping Assistant

A voice-first shopping list manager: speak naturally in **English, Hindi or Spanish**, and the
assistant adds, removes, updates, completes, searches and substitutes items — plus it suggests
what you're probably about to run out of.

## Features

- **Voice input (multilingual)** — Web Speech API recognition with live interim transcript,
  language switcher (en-US / hi-IN / es-ES) and graceful messaging in unsupported browsers.
- **Natural language understanding** — an AI NLP pass (AI Gateway) with a deterministic,
  rule-based parser as fallback, so the app keeps working with no network or no credits.
- **Shopping list management** — add / remove / update quantities and units, tick off items,
  automatic category grouping, manual add dialog, persisted locally.
- **Smart suggestions** — history-based restock intervals, frequently-bought items, seasonal
  picks and complements for what's already on the list, each with a short "why".
- **Voice-activated search** — "find toothpaste under five dollars" parses brand, price and size
  filters and returns matching catalog products; "alternatives to milk" returns substitutes.
- **Ambiguity handling** — low-confidence commands ask a quick "did you mean" instead of guessing.

## Voice commands to try

| Intent     | Example                                                                     |
| ---------- | --------------------------------------------------------------------------- |
| Add        | "Add two bottles of water" · "मुझे पाँच सेब चाहिए" · "Agrega tres manzanas" |
| Remove     | "Remove milk" · "दूध हटाओ"                                                  |
| Update     | "Change apples to ten"                                                      |
| Complete   | "Mark bread as bought"                                                      |
| Search     | "Find toothpaste under five dollars"                                        |
| Substitute | "Show me alternatives to milk"                                              |
| Clear      | "Clear my list"                                                             |

## Architecture

```
src/
  routes/index.tsx            page shell + SEO metadata
  pages/Dashboard.tsx         dashboard composition
  components/                 voice / shopping / suggestions / search / history UI
  hooks/
    useSpeechRecognition.ts   Web Speech API wrapper
    useShoppingList.ts        list state, purchase history, persistence
    useAssistant.ts           command pipeline: parse -> execute -> feedback
  lib/
    assistant.functions.ts    server functions (parse, search, suggest, substitutes)
    nlp.server.ts             AI NLP layer, falls back to the rule parser
    parser.ts                 deterministic multilingual NLP engine
    suggestions.ts            recommendation engine
    catalog.ts / search.ts    product catalog + filtering
```

**Full-stack**: the React frontend talks to TanStack Start **server functions** (the Node-side
backend) for parsing, search, substitutes and suggestions. List data persists in the browser so
the demo needs no external database or accounts.

## Approach (200 words)

The goal was a shopping assistant that feels instant and never dead-ends. Voice capture uses the
browser's Web Speech API so there is no audio upload latency; the transcript is then interpreted
by a two-tier NLP pipeline. Tier one is an AI call through the AI Gateway that returns a
structured intent (action, item, quantity, unit, filters, confidence). Tier two is a hand-written
multilingual parser covering English, Hindi and Spanish keyword sets, spelled-out and Devanagari
numerals, units and price/brand/size filter phrases. Because the fallback is deterministic and
local, an API outage degrades quality, not function.

Parsed intents flow through a single executor that mutates list state and returns a human
sentence used for both the toast and the command log, keeping feedback consistent across voice,
example chips and manual UI. Confidence below a threshold triggers a "did you mean" prompt
instead of a wrong mutation.

Suggestions combine purchase history (per-item average interval versus days since last purchase),
frequency, seasonal relevance and category complements, each surfaced with its reason so the
recommendation is explainable. The UI is a calm, mobile-first layout built on semantic design
tokens, with the microphone as the clear primary action.

## Running locally

```bash
bun install
bun run dev
```
