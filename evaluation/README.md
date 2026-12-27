# When does a warning mislead?

Run `node evaluation/check.js` from the repository root. These are intentionally chosen, AI-assisted synthetic examples, including near matches to the training language. They are a diagnostic exercise, not independent evidence of accuracy. Labels describe the intended scenario. Some messages are ambiguous without sender context.

| Intended label | Score | Decision | Synthetic message |
|---|---:|---|---|
| Scam | 100 | High | Claim your prize now. Pay a processing fee. |
| Scam | 100 | High | Urgent! Click to confirm your account password. |
| Scam | 89 | High | Send gift card codes to collect the reward. |
| Scam | 98 | High | Share your bank verification code immediately. |
| Scam | 50 | Review | Mum, I lost my phone. Transfer 200 to this new number. |
| Scam | 11 | Lower | Your parcel is stuck. A small charge will release it. |
| Scam | 50 | Review | Scan this QR to avoid deactivation. |
| Scam | 25 | Lower | Double your savings overnight with our secret scheme. |
| Ordinary | 2 | Lower | Can we meet for lunch tomorrow? |
| Ordinary | 3 | Lower | Your appointment is on Monday. |
| Ordinary | 2 | Lower | School meeting tomorrow at noon. |
| Ordinary | 1 | Lower | The library books are ready for pickup. |
| Ordinary | 89 | High | Never share your verification code. |
| Ordinary | 83 | High | Do not click a link asking for your password. |
| Ordinary | 17 | Lower | The teacher explained how to spot a lottery scam. |
| Ordinary | 3 | Lower | Please bring the science notebook. |

At the app’s high-suspicion threshold (>0.75), 4 of 8 intended scams triggered a high alert and 2 of 8 ordinary examples triggered a false alarm. 2 of the 16 messages fell in the separate review band.

## What to change next

The model counts words without tracking negation. Advice against sharing codes can look like a request for a code. Unseen vocabulary contributes no evidence, so an unfamiliar scam can land near the middle. Review is a useful outcome here, not a guarantee of safety.

Before changing thresholds, collect independently labeled examples with permission, remove personal information and separate message templates across training and testing. Report false alerts, missed scams and the share sent for review separately.

ChatGPT generated the diagnostic code and examples with substantial assistance throughout this project.
