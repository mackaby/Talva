// Writes the minified browser copy of the request catalogue, loaded lazily by /pqc-index.
import { readFileSync, writeFileSync } from "node:fs";
const raw = JSON.parse(readFileSync("src/content/pqc-geo-catalog.json", "utf8"));
writeFileSync("public/pqc-index/geo-catalog.json", JSON.stringify(raw));
console.log("wrote public/pqc-index/geo-catalog.json");
