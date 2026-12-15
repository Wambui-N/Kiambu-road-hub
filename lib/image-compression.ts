const MAX_DIMENSION = 1920
const JPEG_WEBP_QUALITY = 0.82
const SKIP_BELOW_BYTES = 400 * 1024

const COMPRESSIBLE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

/**
 * Downscales and re-encodes an image client-side before upload, so a raw
 * phone photo (often several MB) doesn't have to travel over the wire at
 * full resolution. Skips small files, GIFs (would flatten animation) and
 * non-image files. Falls back to the original file on any decode/encode
 * error — compression must never block an upload.
 */
export async function compressImageFile(file: File): Promise<File> {
  if (!COMPRESSIBLE_TYPES.has(file.type) || file.size <= SKIP_BELOW_BYTES) {
    return file
  }

  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
    const width = Math.round(bitmap.width * scale)
    const height = Math.round(bitmap.height * scale)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, file.type, JPEG_WEBP_QUALITY)
    )
    if (!blob || blob.size >= file.size) return file

    return new File([blob], file.name, { type: file.type, lastModified: file.lastModified })
  } catch {
    return file
  }
}
