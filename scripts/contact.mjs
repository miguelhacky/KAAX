import sharp from 'sharp'

const files = [
  'forklift',
  'bottling',
  'conveyor',
  'soy',
  'soy-field',
  'cricket',
  'lab',
  'warehouse',
  'apatzingan',
  'packaging-line',
  'plant',
  'cutlet-cross',
]
const cols = 4
const tw = 300
const th = 225
const pad = 8
const label = 24
const rows = Math.ceil(files.length / cols)
const W = cols * (tw + pad) + pad
const H = rows * (th + label + pad) + pad
const comps = []

for (let i = 0; i < files.length; i += 1) {
  const x = pad + (i % cols) * (tw + pad)
  const y = pad + Math.floor(i / cols) * (th + label + pad)
  const buf = await sharp(`assets-src/${files[i]}.jpg`)
    .resize(tw, th, { fit: 'cover' })
    .jpeg()
    .toBuffer()
  comps.push({ input: buf, left: x, top: y })
  const svg = `<svg width="${tw}" height="${label}"><text x="2" y="17" font-family="Arial" font-size="14" fill="#ffffff">${files[i]}</text></svg>`
  comps.push({ input: Buffer.from(svg), left: x, top: y + th })
}

await sharp({ create: { width: W, height: H, channels: 3, background: '#101f18' } })
  .composite(comps)
  .jpeg({ quality: 82 })
  .toFile('C:/Users/Usuario/AppData/Local/Temp/opencode/contact2.jpg')

console.log('ok')
