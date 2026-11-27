import sharp from 'sharp'
import { mkdir, copyFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'assets-src'
const BRAND = 'src/assets/brand'
const IMG = 'src/assets/images'

await mkdir(BRAND, { recursive: true })
await mkdir(IMG, { recursive: true })

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)))

/** Remove a white matte and optionally recolor the artwork. */
async function knockoutWhite(input, output, { color = null, width = null, cropTop = 1 } = {}) {
  const image = sharp(input).ensureAlpha()
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(data.length)

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    // Alpha is derived from how far the pixel is from pure white.
    let alpha = 255 - Math.min(r, g, b)
    if (alpha < 10) alpha = 0

    if (alpha === 0) {
      out[i] = 0
      out[i + 1] = 0
      out[i + 2] = 0
      out[i + 3] = 0
      continue
    }

    const af = alpha / 255
    // Un-matte the color so edges keep their original hue.
    const ur = clamp((r - 255 * (1 - af)) / af)
    const ug = clamp((g - 255 * (1 - af)) / af)
    const ub = clamp((b - 255 * (1 - af)) / af)

    if (color) {
      out[i] = color[0]
      out[i + 1] = color[1]
      out[i + 2] = color[2]
    } else {
      out[i] = ur
      out[i + 1] = ug
      out[i + 2] = ub
    }
    out[i + 3] = alpha
  }

  let pipeline = sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })

  // sharp cannot combine trim + extract on a raw input, so trim in a
  // separate pass and crop the resulting PNG.
  const trimmed = await pipeline.trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true })
  pipeline = sharp(trimmed.data)

  if (cropTop < 1) {
    pipeline = pipeline.extract({
      left: 0,
      top: 0,
      width: trimmed.info.width,
      height: Math.round(trimmed.info.height * cropTop),
    })
  }

  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true })

  await pipeline.png({ compressionLevel: 9 }).toFile(output)
  return output
}

/** Crop the badge to a cream square that preserves the overflowing wordmark. */
async function squareBadge(input, output, size = 900) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const bg = [data[0], data[1], data[2]]
  let minX = info.width
  let minY = info.height
  let maxX = 0
  let maxY = 0

  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const i = (y * info.width + x) * 4
      const diff =
        Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2])
      if (diff > 40) {
        if (x < minX) minX = x
        if (y < minY) minY = y
        if (x > maxX) maxX = x
        if (y > maxY) maxY = y
      }
    }
  }

  const content = await sharp(input)
    .extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 })
    .png()
    .toBuffer()

  const meta = await sharp(content).metadata()
  const padding = Math.round(Math.max(meta.width, meta.height) * 0.015)
  const inner = size - padding * 2
  const resized = await sharp(content)
    .resize({
      width: inner,
      height: inner,
      fit: 'contain',
      background: { r: bg[0], g: bg[1], b: bg[2], alpha: 1 },
    })
    .png()
    .toBuffer()

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 3,
      background: { r: bg[0], g: bg[1], b: bg[2] },
    },
  })
    .composite([{ input: resized, left: padding, top: padding }])
    .png({ compressionLevel: 9 })
    .toFile(output)
}
/** Resize + convert a photo to WebP. */
async function photo(input, output, width, height, quality = 80) {
  await sharp(input)
    .rotate()
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .webp({ quality, effort: 5 })
    .toFile(output)
}

/* ------------------------------------------------------------------ */
/* Brand assets                                                        */
/* ------------------------------------------------------------------ */

await knockoutWhite(`${SRC}/kaax-wordmark.jpg`, `${BRAND}/kaax-gold.png`, {
  width: 900,
  cropTop: 0.82,
})
await knockoutWhite(`${SRC}/kaax-wordmark.jpg`, `${BRAND}/kaax-green.png`, {
  color: [20, 58, 43],
  width: 900,
  cropTop: 0.82,
})
await knockoutWhite(`${SRC}/kaax-wordmark.jpg`, `${BRAND}/kaax-cream.png`, {
  color: [247, 242, 231],
  width: 900,
  cropTop: 0.82,
})
await knockoutWhite(`${SRC}/krix-logo.jpg`, `${BRAND}/krix-logo.png`, { width: 1100 })
await squareBadge(`${SRC}/kaax-badge.jpg`, `${BRAND}/kaax-badge.png`, 900)

// Favicon: the circular K'áax seal.
await sharp(`${BRAND}/kaax-badge.png`)
  .resize({
    width: 64,
    height: 64,
    fit: 'contain',
    background: { r: 18, g: 53, b: 42, alpha: 1 },
  })
  .png()
  .toFile(`${BRAND}/favicon-64.png`)

/* ------------------------------------------------------------------ */
/* Photography                                                         */
/* ------------------------------------------------------------------ */

await photo(`${SRC}/cutlet-hero.jpg`, `${IMG}/hero-product.webp`, 1100, 1375, 82)
await photo(`${SRC}/cutlet-hero.jpg`, `${IMG}/hero-product-sm.webp`, 600, 750, 78)
await photo(`${SRC}/cutlet-top.jpg`, `${IMG}/product-top.webp`, 900, 1125, 80)
await photo(`${SRC}/cutlet-top.jpg`, `${IMG}/product-top-sm.webp`, 480, 600, 76)
await photo(`${SRC}/cutlet-cross.jpg`, `${IMG}/product-cross.webp`, 900, 1125, 80)
await photo(`${SRC}/cutlet-cross.jpg`, `${IMG}/product-cross-sm.webp`, 480, 600, 76)
await photo(`${SRC}/cutlet-hero.jpg`, `${IMG}/product-hero-detail.webp`, 900, 675, 80)

await photo(`${SRC}/plant.jpg`, `${IMG}/plant.webp`, 1800, 1200, 82)
await photo(`${SRC}/plant.jpg`, `${IMG}/plant-sm.webp`, 900, 600, 78)
await photo(`${SRC}/plant.jpg`, `${IMG}/plant-wide.webp`, 2000, 1125, 82)
await photo(`${SRC}/plant.jpg`, `${IMG}/plant-square.webp`, 900, 900, 80)

await photo(`${SRC}/lab.jpg`, `${IMG}/lab.webp`, 900, 700, 78)
await photo(`${SRC}/soy.jpg`, `${IMG}/soy.webp`, 900, 700, 78)
await photo(`${SRC}/soy-field.jpg`, `${IMG}/soy-field.webp`, 1000, 750, 78)
await photo(`${SRC}/cricket.jpg`, `${IMG}/cricket.webp`, 900, 700, 78)
await photo(`${SRC}/forklift.jpg`, `${IMG}/forklift.webp`, 800, 600, 76)
await photo(`${SRC}/conveyor.jpg`, `${IMG}/conveyor.webp`, 800, 600, 76)
await photo(`${SRC}/warehouse.jpg`, `${IMG}/warehouse.webp`, 800, 600, 76)
await photo(`${SRC}/packaging-line.jpg`, `${IMG}/packaging-line.webp`, 800, 600, 76)
await photo(`${SRC}/bottling.jpg`, `${IMG}/bottling.webp`, 1200, 800, 78)
await photo(`${SRC}/apatzingan.jpg`, `${IMG}/apatzingan.webp`, 1200, 800, 78)

/* ------------------------------------------------------------------ */
/* Open Graph image                                                    */
/* ------------------------------------------------------------------ */

const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d2a20"/>
      <stop offset="1" stop-color="#1c4b37"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1050" cy="90" r="260" fill="#c39a3f" opacity="0.12"/>
  <circle cx="120" cy="590" r="220" fill="#c39a3f" opacity="0.08"/>
  <text x="80" y="210" fill="#e8c877" font-family="Arial, Helvetica, sans-serif" font-size="22" letter-spacing="6">INNOVACIÃ“N ALIMENTARIA</text>
  <text x="80" y="330" fill="#f7f2e7" font-family="Georgia, 'Times New Roman', serif" font-size="72">MÃ¡s proteÃ­na</text>
  <text x="80" y="410" fill="#f7f2e7" font-family="Georgia, 'Times New Roman', serif" font-size="72" font-style="italic">en cada bocado.</text>
  <text x="82" y="490" fill="#cfe0d3" font-family="Arial, Helvetica, sans-serif" font-size="24">K'Ã¡ax Â· K'rix Â· ApatzingÃ¡n, MichoacÃ¡n</text>
  <text x="82" y="560" fill="#e8c877" font-family="Arial, Helvetica, sans-serif" font-size="18" letter-spacing="4">K'ÃAX.MX</text>
</svg>`

const ogLogo = await sharp(`${BRAND}/kaax-cream.png`).resize({ width: 300 }).toBuffer()
await sharp(Buffer.from(ogSvg))
  .composite([{ input: ogLogo, left: 800, top: 400 }])
  .jpeg({ quality: 88 })
  .toFile(`${BRAND}/og-image.jpg`)

console.log('Assets ready.')




