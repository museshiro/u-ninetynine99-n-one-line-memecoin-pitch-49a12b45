import { mkdirSync, writeFileSync } from "node:fs";

// TrolleyCoin: abandoned shopping carts are the reserve, and the yield is
// the coins shoppers leave behind in the slot.
const entry =
  "TrolleyCoin: backed 1:1 by abandoned shopping carts, paying interest in the coins left in the slot.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output is mounted by the sandbox; if it already exists there is nothing to do.
}

// The entry is exactly one line: no trailing newline is added.
writeFileSync("/output/entry.txt", entry, "utf8");
