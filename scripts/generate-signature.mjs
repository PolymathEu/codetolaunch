import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const TEXT = "Code To Launch";
const FONT_SIZE = 64;
const FONT_PATH = resolve(ROOT, "public/fonts/signature.ttf");
const OUT_PATH = resolve(ROOT, "components/ui/signature-data.json");

const buf = readFileSync(FONT_PATH);
const font = opentype.parse(
    buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
);

const padding = FONT_SIZE * 0.15;
const baseline = FONT_SIZE + padding;
let x = padding;
const paths = [];

for (const char of TEXT) {
    const glyph = font.charToGlyph(char);
    paths.push(glyph.getPath(x, baseline, FONT_SIZE).toPathData(3));
    x += (glyph.advanceWidth ?? font.unitsPerEm) * (FONT_SIZE / font.unitsPerEm);
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, JSON.stringify({ paths, width: x + padding }));
console.log(`Wrote ${paths.length} glyph paths to ${OUT_PATH}`);