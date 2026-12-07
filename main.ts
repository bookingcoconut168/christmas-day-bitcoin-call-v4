import { mkdirSync, writeFileSync } from "node:fs";

// Christmas Day Bitcoin Call v4 — "capitulation done, ceiling intact".
// Grounded on live data at build time, 2026-12-08 ~04:20 +08:
// - BTC ~$47,500, +3% in 24h, -20% on the week, -62% vs Oct 2025 high $126,080
//   (CoinGecko via CoinGlass, data as of 2026-12-08 03:32 +08).
// - Saturday low ~$40,800, weakest since January 2024; rebound +17% from the low
//   (CoinDesk, 7 Dec 2026).
// - $4.4bn liquidations in 24h on 5 Dec, 84% longs; $9bn realized losses in two
//   days (Glassnode); open interest $14.5bn, lowest since Dec 2024 (AInvest/CryptoQuant).
// - Funding turned negative, shorts pay longs; CVD positive — short covering, not
//   fresh spot demand (CoinDesk, 7 Dec 2026).
// - US spot ETFs: -$1.38bn in December's first four sessions; -$8.22bn since
//   30 Oct, outflows on 22 of 25 sessions; November -$6.2bn, a record
//   (Farside Investors via DCForecasts/CryptoDataAPI).
// - Fed decides 9 Dec: 25bp hike to 4.00-4.25% ~96.6% priced (CME FedWatch);
//   November CPI due 10 Dec 13:30 UTC.
const ENTRY =
  "Bitcoin trades near $47,500 on 8 December, up 3% in 24 hours but still 20% below a week ago and 62% under its October 2025 high of $126,080 (CoinGecko/CoinGlass). The crash has flushed leverage: $4.4bn liquidated on 5 December, 84% longs, open interest at $14.5bn, its lowest since December 2024, and funding is negative - the crowd is short while spot buys. But institutions still sell: US spot ETFs lost $1.38bn in December's first four sessions and $8.2bn since 30 October, one inflow day. The Fed is expected to hike 25bp on 9 December and November CPI lands 10 December, so liquidity stays tight into Christmas. Call: $48,000 on Christmas Day, range $43,000-$54,000, 60% confidence. Wrong if ETF inflows sustain above $500m a day, or $40,800 breaks and triggers a fresh liquidation wave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
