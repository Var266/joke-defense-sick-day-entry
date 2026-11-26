import { mkdirSync, writeFileSync } from "node:fs";

const text = "My immune system filed for PTO without telling me.";

// Gate: entry harus 1-200 karakter sebelum ditulis.
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry length out of gate: ${text.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
