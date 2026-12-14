import Image from 'next/image'
import { BookOpen } from 'lucide-react'

export default function BookCover({
  imageUrl,
  alt,
  size,
}: {
  imageUrl: string | null
  alt: string
  size: 'row' | 'detail'
}) {
  const maxWidth = size === 'row' ? 'max-w-[240px]' : 'max-w-[340px]'

  return (
    <div className={`relative w-full ${maxWidth} aspect-[148/210] mx-auto`}>
      {/* Stacked page edges behind the cover, suggesting book depth */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-r-md bg-[#f5f1e8] border border-border" />
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-r-md bg-[#faf8f2] border border-border" />

      <div
        className={`relative w-full h-full [perspective:1000px] ${size === 'detail' ? 'animate-book-open' : ''}`}
      >
        <div
          className="relative w-full h-full rounded-r-md overflow-hidden shadow-lg bg-muted flex items-center justify-center transition-transform duration-500 ease-out [transform-origin:left_center] group-hover:[transform:rotateY(-8deg)]"
        >
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={alt}
              fill
              sizes={size === 'detail' ? '(max-width: 1024px) 60vw, 340px' : '(max-width: 640px) 50vw, 240px'}
              className="object-cover"
            />
          ) : (
            <BookOpen className="w-10 h-10 text-primary" strokeWidth={1.5} />
          )}
        </div>
      </div>
    </div>
  )
}
