'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Building2 } from 'lucide-react'

interface HotelPhoto {
  src: string
  alt: string
}

const AUTOPLAY_DELAY_MS = 4000

export default function HotelPhotoCarousel({
  images,
  priority = false,
}: {
  images: HotelPhoto[]
  priority?: boolean
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current
    if (!el) return
    const clamped = (index + images.length) % images.length
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' })
    setActive(clamped)
  }

  useEffect(() => {
    if (images.length < 2) return
    const timer = setTimeout(() => scrollToIndex(active + 1), AUTOPLAY_DELAY_MS)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, images.length])

  if (images.length === 0) {
    return (
      <div className="relative h-80 bg-muted flex items-center justify-center">
        <Building2 className="w-10 h-10 text-muted-foreground/40" />
      </div>
    )
  }

  if (images.length === 1) {
    return (
      <div className="relative h-80">
        <Image
          src={images[0].src}
          alt={images[0].alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 624px"
          className="object-cover"
        />
      </div>
    )
  }

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el || el.clientWidth === 0) return
    setActive(Math.round(el.scrollLeft / el.clientWidth))
  }

  return (
    <div className="relative h-80 group">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
      >
        {images.map((img, i) => (
          <div key={i} className="relative h-full w-full shrink-0 snap-start">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={priority && i === 0}
              sizes="(max-width: 1024px) 100vw, 624px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollToIndex(active - 1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Previous photo"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => scrollToIndex(active + 1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Next photo"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}
