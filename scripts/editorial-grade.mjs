#!/usr/bin/env node
// Applies a consistent editorial color grade (deeper contrast, warm
// highlights, gentle vignette, crisp sharpening) to every real photo in
// public/images, in place. Run once per batch of new photos.
import sharp from "sharp";
import { readdirSync } from "fs";
import { join } from "path";

const dir = process.argv[2] || "public/images";
const files = readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f));

function vignetteSvg(width, height) {
  return Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="v" cx="50%" cy="46%" r="75%">
          <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#1a120e" stop-opacity="0.38"/>
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#v)"/>
    </svg>
  `);
}

for (const file of files) {
  const path = join(dir, file);
  const img = sharp(path);
  const meta = await img.metadata();
  const vignette = vignetteSvg(meta.width, meta.height);

  const graded = await sharp(path)
    .modulate({ saturation: 1.07, hue: -3 })
    .linear(1.06, -8)
    .sharpen({ sigma: 1.1 })
    .composite([{ input: vignette, blend: "multiply" }])
    .jpeg({ quality: 90 })
    .toBuffer();

  await sharp(graded).toFile(path);
  console.log("graded", file);
}
