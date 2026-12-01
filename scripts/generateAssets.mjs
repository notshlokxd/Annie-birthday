import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
const lameCtx = { Int16Array, Float32Array, Uint8Array, Int32Array, Math, console }
lameCtx.window = lameCtx
lameCtx.self = lameCtx
vm.runInNewContext(
  fs.readFileSync(require.resolve('lamejs/lame.min.js'), 'utf8'),
  lameCtx
)
const lamejs = lameCtx.lamejs

const rootDir = process.cwd()
const imagesDir = path.join(rootDir, 'public', 'images')
const audioDir = path.join(rootDir, 'public', 'audio')

fs.mkdirSync(imagesDir, { recursive: true })
fs.mkdirSync(audioDir, { recursive: true })

async function createWebpPlaceholder(filename, options) {
  const { bgTop, bgBottom, accent, border, tag, title, subtitle, note } = options
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="1080" viewBox="0 0 900 1080">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgTop}" />
          <stop offset="100%" stop-color="${bgBottom}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="42%" r="48%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.18" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="1080" fill="url(#bg)" />
      <rect width="900" height="1080" fill="url(#glow)" />
      <rect x="44" y="44" width="812" height="992" fill="none" stroke="${border}" stroke-width="2" stroke-opacity="0.55" />
      <rect x="60" y="60" width="780" height="960" fill="none" stroke="${border}" stroke-width="1" stroke-opacity="0.28" stroke-dasharray="6 8" />

      <!-- Corner flourishes -->
      <path d="M44 100 L44 44 L100 44" fill="none" stroke="${accent}" stroke-width="3" />
      <path d="M800 44 L856 44 L856 100" fill="none" stroke="${accent}" stroke-width="3" />
      <path d="M44 980 L44 1036 L100 1036" fill="none" stroke="${accent}" stroke-width="3" />
      <path d="M800 1036 L856 1036 L856 980" fill="none" stroke="${accent}" stroke-width="3" />

      <!-- Minimal camera/frame emblem -->
      <circle cx="450" cy="400" r="76" fill="none" stroke="${accent}" stroke-width="1.8" stroke-opacity="0.7" />
      <circle cx="450" cy="400" r="56" fill="none" stroke="${accent}" stroke-width="1" stroke-opacity="0.35" />
      <path d="M450 356 L457 393 L494 400 L457 407 L450 444 L443 407 L406 400 L443 393 Z" fill="${accent}" fill-opacity="0.8" />

      <text x="450" y="545" text-anchor="middle" font-family="Georgia, serif" font-size="24" letter-spacing="8" fill="${accent}">${tag}</text>
      <text x="450" y="608" text-anchor="middle" font-family="Georgia, serif" font-size="44" fill="${options.titleColor}">${title}</text>
      <text x="450" y="662" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${options.subColor}" fill-opacity="0.82">${subtitle}</text>

      <line x1="330" y1="720" x2="570" y2="720" stroke="${accent}" stroke-width="1" stroke-opacity="0.45" />
      <text x="450" y="772" text-anchor="middle" font-family="monospace" font-size="18" fill="${options.subColor}" fill-opacity="0.65">${note}</text>
    </svg>
  `
  const outPath = path.join(imagesDir, filename)
  await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(outPath)
}

function generateDreamyMusicBoxMp3() {
  const sampleRate = 44100
  const durationSeconds = 16 // clean 16s seamless-feeling gentle loop
  const totalSamples = sampleRate * durationSeconds
  const pcm = new Int16Array(totalSamples)

  // Soft music-box + warm felt-piano arpeggio in F major / D minor dreamy progression
  // Frequencies (Hz): F4, A4, C5, E5, G4, Bb4, D5, F5
  const notes = [
    // Bar 1 (Fmaj7)
    { t: 0.0, f: 349.23, d: 1.8, amp: 0.24 },
    { t: 0.5, f: 440.0, d: 1.5, amp: 0.2 },
    { t: 1.0, f: 523.25, d: 1.6, amp: 0.22 },
    { t: 1.5, f: 659.25, d: 1.8, amp: 0.19 },
    { t: 2.0, f: 523.25, d: 1.4, amp: 0.17 },
    { t: 2.5, f: 698.46, d: 1.9, amp: 0.21 },
    { t: 3.0, f: 659.25, d: 1.4, amp: 0.18 },
    { t: 3.5, f: 523.25, d: 1.3, amp: 0.16 },

    // Bar 2 (Dm9)
    { t: 4.0, f: 293.66, d: 1.8, amp: 0.24 },
    { t: 4.5, f: 440.0, d: 1.5, amp: 0.19 },
    { t: 5.0, f: 523.25, d: 1.6, amp: 0.21 },
    { t: 5.5, f: 659.25, d: 1.7, amp: 0.19 },
    { t: 6.0, f: 587.33, d: 1.6, amp: 0.21 },
    { t: 6.5, f: 523.25, d: 1.5, amp: 0.18 },
    { t: 7.0, f: 440.0, d: 1.5, amp: 0.17 },
    { t: 7.5, f: 392.0, d: 1.4, amp: 0.15 },

    // Bar 3 (Bbmaj7)
    { t: 8.0, f: 233.08, d: 1.9, amp: 0.23 },
    { t: 8.5, f: 349.23, d: 1.5, amp: 0.19 },
    { t: 9.0, f: 440.0, d: 1.6, amp: 0.21 },
    { t: 9.5, f: 587.33, d: 1.8, amp: 0.2 },
    { t: 10.0, f: 698.46, d: 1.7, amp: 0.21 },
    { t: 10.5, f: 659.25, d: 1.4, amp: 0.18 },
    { t: 11.0, f: 587.33, d: 1.4, amp: 0.17 },
    { t: 11.5, f: 440.0, d: 1.3, amp: 0.16 },

    // Bar 4 (Csus4 -> C7 gentle turnaround)
    { t: 12.0, f: 261.63, d: 1.8, amp: 0.24 },
    { t: 12.5, f: 392.0, d: 1.5, amp: 0.19 },
    { t: 13.0, f: 523.25, d: 1.5, amp: 0.2 },
    { t: 13.5, f: 587.33, d: 1.5, amp: 0.19 },
    { t: 14.0, f: 523.25, d: 1.6, amp: 0.18 },
    { t: 14.5, f: 440.0, d: 1.5, amp: 0.16 },
    { t: 15.0, f: 392.0, d: 1.2, amp: 0.14 },
  ]

  const buffer = new Float32Array(totalSamples)

  for (const note of notes) {
    const startIdx = Math.floor(note.t * sampleRate)
    const len = Math.floor(note.d * sampleRate)
    for (let i = 0; i < len && startIdx + i < totalSamples; i++) {
      const localT = i / sampleRate
      // Gentle music-box attack (14ms) + warm exponential decay
      const attack = Math.min(1, localT / 0.014)
      const decay = Math.exp(-localT * 2.1)
      const fundamental = Math.sin(2 * Math.PI * note.f * localT)
      const softOctave = 0.22 * Math.sin(2 * Math.PI * note.f * 2 * localT) * Math.exp(-localT * 3.8)
      const bellShimmer = 0.06 * Math.sin(2 * Math.PI * note.f * 3 * localT) * Math.exp(-localT * 6.5)
      buffer[startIdx + i] += note.amp * attack * decay * (fundamental + softOctave + bellShimmer)
    }
  }

  // Smooth fade-in and fade-out at loop boundaries to prevent any click
  const fadeSamples = Math.floor(0.18 * sampleRate)
  for (let i = 0; i < fadeSamples; i++) {
    const gain = i / fadeSamples
    buffer[i] *= gain
    buffer[totalSamples - 1 - i] *= gain
  }

  for (let i = 0; i < totalSamples; i++) {
    const clamped = Math.max(-0.92, Math.min(0.92, buffer[i]))
    pcm[i] = Math.round(clamped * 32767)
  }

  const encoder = new lamejs.Mp3Encoder(1, sampleRate, 128)
  const chunkSize = 1152
  const mp3Parts = []

  for (let i = 0; i < pcm.length; i += chunkSize) {
    const slice = pcm.subarray(i, i + chunkSize)
    const encoded = encoder.encodeBuffer(slice)
    if (encoded.length > 0) {
      mp3Parts.push(Buffer.from(encoded))
    }
  }
  const flush = encoder.flush()
  if (flush.length > 0) {
    mp3Parts.push(Buffer.from(flush))
  }

  const mp3Path = path.join(audioDir, 'birthday-music.mp3')
  fs.writeFileSync(mp3Path, Buffer.concat(mp3Parts))
}

await Promise.all([
  createWebpPlaceholder('annie-childhood-01.webp', {
    bgTop: '#EFE4D0',
    bgBottom: '#E0CEB0',
    accent: '#9E7B43',
    border: '#B89558',
    titleColor: '#1E1A16',
    subColor: '#4A3F32',
    tag: 'LITTLE ANNIE · ARCHIVE 01',
    title: 'Original Photo Slot',
    subtitle: 'Awaiting childhood photograph',
    note: 'public/images/annie-childhood-01.webp',
  }),
  createWebpPlaceholder('annie-childhood-02.webp', {
    bgTop: '#ECE0CA',
    bgBottom: '#DAC7A7',
    accent: '#9E7B43',
    border: '#B89558',
    titleColor: '#1E1A16',
    subColor: '#4A3F32',
    tag: 'LITTLE ANNIE · ARCHIVE 02',
    title: 'Original Photo Slot',
    subtitle: 'Awaiting childhood photograph',
    note: 'public/images/annie-childhood-02.webp',
  }),
  createWebpPlaceholder('our-memory-01.webp', {
    bgTop: '#1A1815',
    bgBottom: '#111111',
    accent: '#D6B77B',
    border: '#D6B77B',
    titleColor: '#F2EBDD',
    subColor: '#D9CBB8',
    tag: 'OUR MEMORIES · 01',
    title: 'Reserved For Us',
    subtitle: 'First frame waiting to be filled',
    note: 'public/images/our-memory-01.webp',
  }),
  createWebpPlaceholder('our-memory-02.webp', {
    bgTop: '#181614',
    bgBottom: '#0E0E0E',
    accent: '#D6B77B',
    border: '#D6B77B',
    titleColor: '#F2EBDD',
    subColor: '#D9CBB8',
    tag: 'OUR MEMORIES · 02',
    title: 'Reserved For Us',
    subtitle: 'Chapter five years in the making',
    note: 'public/images/our-memory-02.webp',
  }),
])

generateDreamyMusicBoxMp3()
console.log('Generated all placeholder WebP images and dreamy MP3 audio successfully.')
