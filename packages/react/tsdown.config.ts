import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  platform: "neutral",
  // One output file per source file keeps each "use client" line and lets apps drop unused parts.
  unbundle: true,
  dts: true,
});
