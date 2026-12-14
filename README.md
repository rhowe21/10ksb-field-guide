# 10KSB Field Guide

An unofficial, interactive study guide to the 10,000 Small Businesses curriculum, written from one scholar's class notes (Cohort 28, Spring 2024) and rewritten as general study material.

**What's inside**

- **13 modules and clinics.** Each opens with its 3–5 main lessons, then the detail, a tool, prompts to apply it to your business, a quiz and flashcards.
- **52 quiz questions.** At least three per module, each with the reason for the answer.
- **16 tools,** each with a one-line "how to use it": P&L waterfall, variance coach, cash pulse, zero-point runway, overhead-absorbing price, break-even, seasonality heatmap, balance-sheet ratios, 5 C's radar, delegation builder, buyer's journey mapper, worker classification check, need → solution → value, EBITDA valuation, output dashboard and growth factors compass.
- **My growth plan.** Every answer in one place, exportable.
- **AI coach.** One button builds a prompt from your plan, your numbers and the curriculum. Paste it into Claude or ChatGPT to check your progress since the program, or add the file to a Claude Project or custom GPT for a standing check-in.
- **`llms.txt`.** The whole curriculum as plain text, for any AI assistant.

Everything is saved in the visitor's browser (localStorage). There's no backend, no tracking and no build step.

## Editing the content

All copy lives in `js/data.js`. After any edit, run the review loop:

```bash
node scripts/check.mjs
```

It goes through every module and fails if one has fewer than 3 or more than 5 main lessons, fewer than 3 quiz questions, a quiz answer that isn't covered by that module's material, a missing explanation, a line repeated elsewhere in the guide, or a tool without a "how to use it" line. When everything passes it rebuilds `llms.txt`. Then bump the `?v=` number on the script tags in `index.html` so browsers load the new files.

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
├── llms.txt       the curriculum as plain text (generated)
├── scripts/check.mjs   the content review loop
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
