# ScamShield AI

Privacy-first experimental message triage for ForgeHacks December 2026.

## Run
Open `index.html` in a browser alongside `model.js`. No installation, account, network or API key required. Run `node test.js` for four smoke tests.

## How it works
A Laplace-smoothed naive Bayes text classifier learns token frequencies from 24 synthetic labeled examples in `model.js`. It sums learned log likelihood ratios over distinct known tokens and transforms the result into a bounded score. Positive token contributions provide explanations. All processing occurs locally.

## Limitations
Small synthetic English training set; no independent accuracy evaluation, URL reputation checks or sender verification. Scores are uncalibrated and cannot establish whether a message is safe. Verify through official channels.

## AI disclosure
Created from scratch with substantial ChatGPT assistance, including implementation, synthetic training examples and documentation. Smoke tests are not an accuracy benchmark.
