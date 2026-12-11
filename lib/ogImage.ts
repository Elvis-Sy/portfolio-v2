import { readFile } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"

/** Image de public/ en data URI PNG : ImageResponse ne sait pas décoder le WebP. */
export const publicImageAsPng = async (path: string) => {
  const source = await readFile(join(process.cwd(), "public", path))
  const png = await sharp(source)
    .resize({ width: 1200, withoutEnlargement: true })
    .png()
    .toBuffer()

  return `data:image/png;base64,${png.toString("base64")}`
}
