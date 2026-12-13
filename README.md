# 10KSB Field Guide

An unofficial, interactive study guide to the 10,000 Small Businesses curriculum, written from one scholar's class notes (Cohort 28, Spring 2024) and rewritten as general study material.

**What's inside**

- **13 modules & clinics.** Each has a big idea, a study guide, prompts to apply it to your business, flashcards and a quiz.
- **16 animated tools:** P&L waterfall, variance coach, cash pulse gauge, zero-point runway, overhead-absorbing pricing, break-even chart, seasonality heatmap, balance-sheet scale, 5 C's radar, delegation builder, buyer's journey mapper, worker classification check, need → solution → value, EBITDA valuation with the 30/30/30/10 split, output dashboard, and growth factors compass.
- **My growth plan.** Every answer collected in one place, exportable as Markdown or PDF.

Everything is saved in the visitor's browser (localStorage). There's no backend, no tracking and no build step.

## Run locally

```bash
cd 10ksb-field-guide
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

```
10ksb-field-guide/
├── index.html
├── css/styles.css
└── js/
    ├── util.js    helpers: DOM, tweening, storage
    ├── data.js    all module content (edit this to change the copy)
    ├── tools.js   the interactive tools
    └── app.js     hash router and views
```

All paths are relative, so the folder works at a domain root (`robhowe.io`), on a subdomain (`10ksb.robhowe.io`) or in a subpath (`robhowe.io/10ksb`).

## Live

https://robhowe.io/10ksb/

It's served as static files from the robhowe.io site (Netlify): the folder is copied into that project's `public/10ksb/` and deployed.

## Host your own copy

It's plain static files, so any static host works. On GitHub Pages: fork this repo, go to **Settings → Pages**, deploy from `main`, root folder.

## Disclaimer

Not affiliated with or endorsed by Goldman Sachs, Babson College or the 10,000 Small Businesses program. Not legal, tax or financial advice. Figures and benchmarks are the examples given in class.
