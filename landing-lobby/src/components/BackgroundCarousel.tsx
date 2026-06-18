import { useEffect, useState } from 'react'

type BackgroundCarouselProps = {
  images: string[]
  interval?: number
}

const fallbackGradient =
  'radial-gradient(circle at top, rgba(0, 229, 255, 0.25), transparent 40%), radial-gradient(circle at 20% 20%, rgba(164, 255, 63, 0.25), transparent 35%), #050711'

export default function BackgroundCarousel({ images, interval = 7000 }: BackgroundCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!images.length) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images, interval])

  if (!images.length) {
    return (
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: fallbackGradient,
        }}
      />
    )
  }

  return (
    <div className="absolute inset-0 -z-10">
      {images.map((src, index) => (
        <div
          key={src + index}
          className={`absolute inset-0 transform transition-opacity duration-[2000ms] ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${src}), ${fallbackGradient}`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(35%) contrast(105%) brightness(80%)',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-night-900/90 via-night-900/75 to-black/70" />
    </div>
  )
}
