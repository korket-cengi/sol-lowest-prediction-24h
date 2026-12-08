# SOL Lowest Price Prediction — 24h

Entry for the make.fun bounty **"Prediction: Solana's Lowest Price in the Next 24 Hours"**
(`u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b`).

[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/korket-cengi/sol-lowest-prediction-24h/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/korket-cengi/sol-lowest-prediction-24h/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

`main.ts` (Node 22, no dependencies) writes a single one-line prediction to
`/output/entry.txt`: a specific lowest SOL price in USD for the next 24 hours
plus a short reason.

## The call

> Lowest SOL in the next 24h: $57.42 — breaks the $58.66 support as the post-crash bounce fades into the Fed decision, retesting the Dec 6 low zone.

## Basis (public sources, researched 8 Dec 2026 ~22:45 WIB)

- SOL ~$59.80, down ~2% in 24h and ~17–18% in 7 days.
- 24h range: low ~$58.66, high ~$62.97. Recent lows: Dec 7 $58.94, Dec 6 $56.49, Dec 5 $53.02, Dec 4 ~$52.26.
- Nearest support $58.66, then $58.30; resistance $63.00 / $65.00.
- Bearish context: price below all daily moving averages, RSI ~30 (recovering from ~20), post-crash bounce to $63 rejected, lower high $62.97.
- US Fed decision and CPI due 10 Dec — market nervous ahead of the Fed.
- $57.42 sits below the 24h low ($58.66) but above the Dec 6 low ($56.49): a break of support as the bounce fades into the Fed decision, retesting the Dec 6 low zone.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
