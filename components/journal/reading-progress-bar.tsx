'use client'

import { useEffect, useState } from 'react'

export default function ReadingProgressBar({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById(targetId)
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const scrolled = -rect.top
      setProgress(total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [targetId])

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] sm:h-[3px] bg-primary origin-left z-50"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}
