import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — make.fun entry.
// The line: a weekly screen-time report stops being a passive statistic
// and escalates into an accuser that files a restraining order.
const LINE = "My phone's screen time report just filed a restraining order against me.";

// The gate requires 1-200 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line length ${LINE.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
