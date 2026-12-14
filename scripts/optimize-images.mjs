import { readdir, mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = path.join(root, "assets-src", "images");
const OUT_DIR = path.join(root, "public", "images");
const BRAND_SOURCES = ["logo-dark.png", "logo-light.png"];
const BRAND_OUT_DIR = path.join(root, "public", "brand");
const MAX_WIDTH = 1400;
const QUALITY = 72;

async function convert(input, output, maxWidth) {
  const image = sharp(input);
  const meta = await image.metadata();
  const width = Math.min(meta.width ?? maxWidth, maxWidth);
  const info = await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(output);
  const before = (await stat(input)).size;
  return { width: info.width, height: info.height, before, after: info.size };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(BRAND_OUT_DIR, { recursive: true });

  const files = (await readdir(SOURCE_DIR, { withFileTypes: true }))
    .filter((d) => d.isFile() && /\.(png|jpe?g)$/i.test(d.name))
    .map((d) => d.name);

  const seen = new Map();
  for (const name of files) {
    const base = name.replace(/\.(png|jpe?g)$/i, "");
    if (seen.has(base)) {
      throw new Error(`Two sources would produce ${base}.webp: ${seen.get(base)} and ${name}`);
    }
    seen.set(base, name);
  }

  const manifest = {};
  let totalBefore = 0;
  let totalAfter = 0;

  for (const [base, name] of seen) {
    const r = await convert(path.join(SOURCE_DIR, name), path.join(OUT_DIR, `${base}.webp`), MAX_WIDTH);
    manifest[`/images/${base}.webp`] = { width: r.width, height: r.height };
    totalBefore += r.before;
    totalAfter += r.after;
    console.log(`${name} -> images/${base}.webp ${r.width}x${r.height} ${(r.before / 1024).toFixed(0)}KB -> ${(r.after / 1024).toFixed(0)}KB`);
  }

  const existing = (await readdir(OUT_DIR)).filter(
    (n) => n.endsWith(".webp") && !seen.has(n.replace(/\.webp$/, ""))
  );
  for (const name of existing) {
    const meta = await sharp(path.join(OUT_DIR, name)).metadata();
    manifest[`/images/${name}`] = { width: meta.width, height: meta.height };
  }

  for (const name of BRAND_SOURCES) {
    const base = name.replace(/\.png$/i, "");
    const r = await convert(path.join(root, "public", name), path.join(BRAND_OUT_DIR, `${base}.webp`), 440);
    manifest[`/brand/${base}.webp`] = { width: r.width, height: r.height };
    console.log(`${name} -> brand/${base}.webp ${r.width}x${r.height} ${(r.before / 1024).toFixed(0)}KB -> ${(r.after / 1024).toFixed(0)}KB`);
  }

  await writeFile(
    path.join(root, "src", "data", "imageSizes.json"),
    JSON.stringify(manifest, null, 2) + "\n"
  );
  console.log(`Photos: ${(totalBefore / 1024).toFixed(0)}KB -> ${(totalAfter / 1024).toFixed(0)}KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
