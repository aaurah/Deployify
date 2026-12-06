import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
const dir = resolve(import.meta.dirname, "../dist/public");
const index = resolve(dir, "index.html");
if (!existsSync(index)) throw new Error("Missing Vite output index.html");
copyFileSync(index, resolve(dir, "404.html"));
console.log("GitHub Pages SPA fallback generated");
