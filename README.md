# ScamShield AI

Check a suspicious message locally before deciding whether to click. The app highlights words associated with scam examples and suggests ways to verify the sender.

[Try the app](https://hamed2009-future.github.io/ScamShield-AI/) · [Watch the 35-second demo](https://www.youtube.com/watch?v=gfUaWLU9e5I) · [Syntax Hacks submission](https://devpost.com/software/scamshield-ai-8bdz43)

Originally prepared for ForgeHacks December 2026. The demo retains that event’s branding.

## Try a failure case

Select **Try a sample**, then clear the message and enter “Never share your verification code.” The model flags this safety advice because it recognizes words associated with scams but misses the negation.

[Inspect all 16 diagnostic examples](evaluation/README.md) or run `node evaluation/check.js`. Four of eight intended scams and two of eight ordinary examples triggered high alerts. These deliberately selected cases illustrate failure modes and cannot estimate real-world accuracy.

## Run
Open `index.html` in a browser alongside `model.js`. No installation, account, network or API key required. Run `node test.js` for four smoke tests.

## How it works
A Laplace-smoothed naive Bayes text classifier learns token frequencies from 24 synthetic labeled examples in `model.js`. It sums learned log likelihood ratios over distinct known tokens and transforms the result into a bounded score. Positive token contributions provide explanations. All processing occurs locally.

## Limitations
Small synthetic English training set; no independent accuracy evaluation, URL reputation checks or sender verification. Scores are uncalibrated and cannot establish whether a message is safe. Verify through official channels.

## AI disclosure
Created from scratch with substantial ChatGPT assistance, including implementation, synthetic training examples and documentation. Smoke tests are not an accuracy benchmark.
