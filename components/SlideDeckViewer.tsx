'use client'

import ThaiText from '@/components/ThaiText'
import type { TeachingSlideDeck } from '@/data/teachingSlides'
import { getSlideImagePath } from '@/data/teachingSlides'
import { assetPath } from '@/lib/asset-path'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type SlideDeckViewerProps = {
  deck: TeachingSlideDeck
}

export default function SlideDeckViewer({ deck }: SlideDeckViewerProps) {
  const slideFrameRef = useRef<HTMLDivElement>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const canGoPrev = currentPage > 1
  const canGoNext = currentPage < deck.previewPages

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(deck.previewPages, Math.max(1, page)))
  }

  const goPrev = () => goToPage(currentPage - 1)
  const goNext = () => goToPage(currentPage + 1)

  const toggleFullscreen = async () => {
    const slideFrame = slideFrameRef.current
    if (!slideFrame) return

    if (document.fullscreenElement) {
      await document.exitFullscreen()
      return
    }

    await slideFrame.requestFullscreen()
  }

  useEffect(() => {
    const syncFullscreenState = () => {
      setIsFullscreen(document.fullscreenElement === slideFrameRef.current)
    }

    document.addEventListener('fullscreenchange', syncFullscreenState)
    return () => document.removeEventListener('fullscreenchange', syncFullscreenState)
  }, [])

  useEffect(() => {
    const preloadPages = [currentPage - 1, currentPage + 1].filter(
      (page) => page >= 1 && page <= deck.previewPages
    )

    preloadPages.forEach((page) => {
      const image = new window.Image()
      image.src = assetPath(getSlideImagePath(deck.slug, page))
    })
  }, [currentPage, deck.previewPages, deck.slug])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToPage(currentPage - 1)
      }

      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        goToPage(currentPage + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentPage])

  return (
    <main className="min-h-screen bg-bg px-5 py-8 text-text transition-colors duration-300 lg:px-8">
      <div className="mx-auto max-w-[1560px]">
        <Link
          href="/#teaching-slides"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold text-muted shadow-soft transition hover:-translate-y-0.5 hover:text-orange"
        >
          <ArrowLeft size={17} />
          กลับไปดูตัวอย่างสไลด์
        </Link>

        <section className="mt-8">
          <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h1 className="max-w-5xl text-4xl font-black leading-tight text-text sm:text-5xl">
              <ThaiText text={deck.title} />
            </h1>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-bold text-text shadow-soft transition hover:-translate-y-0.5 hover:text-orange"
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              {isFullscreen ? 'ออกจากเต็มจอ' : 'เต็มหน้าจอ'}
            </button>
          </div>

          <div
            ref={slideFrameRef}
            className="slide-fullscreen-frame group relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[28px] border border-border bg-black shadow-soft"
          >
            <div className="slide-viewport relative mx-auto aspect-video w-full max-w-[1280px] overflow-hidden bg-black">
              <img
                key={`${deck.slug}-${currentPage}`}
                src={assetPath(getSlideImagePath(deck.slug, currentPage))}
                alt={`${deck.title} หน้า ${currentPage}`}
                className="h-full w-full object-contain"
                loading={currentPage <= 2 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>

            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              className="absolute left-4 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-soft backdrop-blur transition hover:-translate-x-0.5 hover:bg-black/60 disabled:pointer-events-none disabled:opacity-0"
              aria-label="สไลด์ก่อนหน้า"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              className="absolute right-4 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-soft backdrop-blur transition hover:translate-x-0.5 hover:bg-black/60 disabled:pointer-events-none disabled:opacity-0"
              aria-label="สไลด์ถัดไป"
            >
              <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-4 right-4 z-20">
              <button
                type="button"
                onClick={toggleFullscreen}
                className="grid size-11 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-soft backdrop-blur transition hover:bg-black/60"
                aria-label={isFullscreen ? 'ออกจากเต็มจอ' : 'ดูเต็มหน้าจอ'}
              >
                {isFullscreen ? <Minimize2 size={19} /> : <Maximize2 size={19} />}
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-bold text-text shadow-soft transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft size={18} />
              ก่อนหน้า
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-bold text-white shadow-[0_18px_38px_var(--accent-shadow)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
            >
              ถัดไป
              <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
