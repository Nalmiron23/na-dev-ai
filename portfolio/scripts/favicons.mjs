import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const src = join(root, 'public', 'logo.png')

const targets = [
  { out: 'favicon-32.png', size: 32 },
  { out: 'favicon-16.png', size: 16 },
  { out: 'apple-touch-icon.png', size: 180 },
]

for (const { out, size } of targets) {
  await sharp(src).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(join(root, 'public', out))
  console.log(`wrote public/${out}`)
}
