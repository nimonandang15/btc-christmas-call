// Christmas Day Bitcoin Call — entry program for make.fun.
// Writes the forecast to /output/entry.txt. The gate requires UTF-8 text
// of 1 to 800 characters; the text below is written once, verbatim, and
// the program performs no network access and reads no outside data.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin trades at $47,800 on 8 December, down 37% from $75,900 on 8 November and 17% above Saturday's $40,833 low, its weakest since January 2024. The damage is measurable: US spot ETFs lost a record $6.2bn in November, $1.25bn in two days, and $3.6bn of leveraged positions were liquidated on 5 December. The next driver is dated: the Fed decides on 9 December, a 25bp hike to 4.00-4.25% already 96% priced, with CPI on 10 December. A hike with no hawkish surprise removes the year's last risk event; thin Christmas liquidity then favours short covering, while ETF flows cap the upside. Call: $52,000 on Christmas Day, range $44,000-$58,000, confidence 55%. Wrong if the Fed signals more hikes or ETF outflows persist past 15 December: either breaks $45,000 and retests $40,833.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
