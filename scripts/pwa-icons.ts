import zlib from "node:zlib"

/** Draws the app icon (purple square, white ring, pink and white dots) as a PNG of the given size. */
export function drawIcon(size: number): Buffer {
  const S = 4 // supersampling for smooth edges
  const u = size / 64
  const shapes = (x: number, y: number): [number, number, number] => {
    const d = (cx: number, cy: number) => Math.hypot(x / u - cx, y / u - cy)
    if (d(27, 28) <= 4) return [244, 114, 182]
    if (d(37, 36) <= 3) return [255, 255, 255]
    if (Math.abs(d(32, 32) - 17) <= 2) return [255, 255, 255]
    return [107, 63, 160]
  }
  const raw = Buffer.alloc((size * 3 + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0
    for (let x = 0; x < size; x++) {
      let r = 0, g = 0, b = 0
      for (let i = 0; i < S; i++)
        for (let j = 0; j < S; j++) {
          const c = shapes(x + (i + 0.5) / S, y + (j + 0.5) / S)
          r += c[0]; g += c[1]; b += c[2]
        }
      const o = y * (size * 3 + 1) + 1 + x * 3
      raw[o] = Math.round(r / (S * S)); raw[o + 1] = Math.round(g / (S * S)); raw[o + 2] = Math.round(b / (S * S))
    }
  }
  const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    return c >>> 0
  })
  const crc = (buf: Buffer) => {
    let c = 0xffffffff
    for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
    return (c ^ 0xffffffff) >>> 0
  }
  const chunk = (type: string, data: Buffer) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type, "ascii"), data])
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(td))
    return Buffer.concat([len, td, c])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ])
}

export const ICONS: Record<string, number> = { "apple-touch-icon.png": 180, "icon-192.png": 192, "icon-512.png": 512 }
