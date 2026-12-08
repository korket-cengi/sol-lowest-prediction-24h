import { mkdirSync, writeFileSync } from "node:fs";

// Prediction for the make.fun bounty "Prediction: Solana's Lowest Price in the
// Next 24 Hours" (slug: u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b).
//
// Research snapshot (8 Dec 2026 ~22:45 WIB, public sources): SOL ~$59.80,
// down ~2% in 24h and ~17-18% in 7 days; 24h low ~$58.66; Dec 6 low $56.49;
// support $58.66, resistance $63.00; RSI ~30; Fed decision + US CPI due Dec 10.
// Call: $57.42 — breaks the $58.66 support as the post-crash bounce fades into
// the Fed decision, retesting the Dec 6 low zone.

const PREDICTION =
  "Lowest SOL in the next 24h: $57.42 — breaks the $58.66 support as the post-crash bounce fades into the Fed decision, retesting the Dec 6 low zone.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, PREDICTION, "utf8");
