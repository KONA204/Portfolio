type CoverSource = { src: string; width: number }

const screenshotRatios: Partial<Record<string, number>> = {
  'ecommerce-platform': 2874 / 1657,
  'food-delivery-platform': 2879 / 1540,
  'nike-ecommerce-concept': 2857 / 1623,
  sportscentral: 2879 / 1561,
}

export function projectCover(slug: string) {
  const base = `/project-covers/${slug}`
  const screenshotRatio = screenshotRatios[slug]
  const widths = screenshotRatio || slug === 'personal-portfolio'
    ? [320, 640, 1280, 2560]
    : slug === 'forensic-handwriting-verification'
      ? [320, 640, 1200, 1536]
      : [320, 508]
  const original = widths.length === 2 ? 508 : widths[2]
  const sources: CoverSource[] = widths.map((width) => ({
    width,
    src: screenshotRatio ? `${base}-${width}.jpg` : `${base}${width === original ? '' : `-${width}`}.webp`,
  }))
  const largest = sources[sources.length - 1]
  const ratio = screenshotRatio ?? (slug === 'personal-portfolio' ? 1.6 : slug === 'forensic-handwriting-verification' ? 1.5 : 1)

  return {
    src: sources.find(({ width }) => width === original)!.src,
    srcSet: sources.map(({ src, width }) => `${src} ${width}w`).join(', '),
    sources,
    largest,
    ratio,
  }
}

const decodedImages = new Map<string, Promise<HTMLImageElement | null>>()

export function decodeProjectCover(slug: string, cssWidth: number) {
  const cover = projectCover(slug)
  const pixels = cssWidth * window.devicePixelRatio
  const source = cover.sources.find(({ width }) => width >= pixels) ?? cover.largest
  const cached = decodedImages.get(source.src)
  if (cached) return cached

  const image = new Image()
  image.alt = ''
  image.decoding = 'async'
  image.src = source.src
  const decoded = image.decode().then(() => image, () => {
    decodedImages.delete(source.src)
    return null
  })
  decodedImages.set(source.src, decoded)
  return decoded
}

export function prefetchProjectCover(slug: string) {
  const cover = projectCover(slug)
  const width = Math.min(window.innerWidth, 1132, (window.innerHeight * 0.68) * cover.ratio)
  void decodeProjectCover(slug, width)
}
