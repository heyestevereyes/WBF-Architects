// Genera content/images.generated.json con las dimensiones reales y el LQIP de public/images.
// Ejecutar `pnpm images` después de añadir o cambiar fotos.
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve('public')
const entries = await readdir(path.join(root, 'images'), { recursive: true, withFileTypes: true })
const files = entries
  .filter((entry) => entry.isFile() && /\.(jpe?g|png|webp|avif)$/i.test(entry.name))
  .map((entry) => path.join(entry.parentPath, entry.name))
  .sort()

const manifest = {}
for (const file of files) {
  const { width, height, orientation = 1 } = await sharp(file).metadata()
  const rotated = orientation >= 5
  const lqip = await sharp(file).rotate().resize(20).jpeg({ quality: 50 }).toBuffer()
  manifest[`/${path.relative(root, file).split(path.sep).join('/')}`] = {
    width: rotated ? height : width,
    height: rotated ? width : height,
    lqip: `data:image/jpeg;base64,${lqip.toString('base64')}`,
  }
}

await writeFile('content/images.generated.json', `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`✓ ${files.length} imágenes`)
