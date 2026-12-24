# Room to Breathe

A housing affordability explorer that shows how monthly rent relates to gross income. Compare sample cities or enter your own numbers to see a rent-to-income ratio and what remains before taxes and other expenses.

**The city data is fictional and illustrative.** It is not current market information. This project is an educational starting point, not financial advice.

## Run locally

This static website has no runtime dependencies. Serve the folder over HTTP (JavaScript modules may not load from a `file://` URL):

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. To run the tests, use Node.js 18 or newer and run `node --test` (or `npm test`).

## How it works

- Monthly gross income = annual household income ÷ 12.
- Rent-to-income ratio = monthly rent ÷ monthly gross income × 100.
- Income after rent = monthly gross income − monthly rent, before taxes and other expenses.

The 30% threshold is a common rule of thumb, not a guarantee of affordability. The comparison shows fixed sample values; editing your scenario does not change those values.

## Project structure

- `index.html` and `styles.css`: interface and styling.
- `app.js`: interaction and presentation.
- `calculations.js`: reusable, tested affordability logic.
- `data.js`: fictional sample data.

## Future direction

Replace sample data with properly sourced, dated data and document geography, definitions, usage rights, and update frequency. Potential product features include saved comparisons and richer location insights. Payments, accounts, analytics, and data collection are not implemented.

## Rights

All rights reserved. No license to copy, modify, or redistribute this code is granted at this time. The owner may choose a license later.
