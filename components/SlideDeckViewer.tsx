'use client'

import ThaiText from '@/components/ThaiText'
import type { TeachingSlideDeck } from '@/data/teachingSlides'
import { getSlideImagePath } from '@/data/teachingSlides'
import { assetPath } from '@/lib/asset-path'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type SlideDeckViewerProps = {
  deck: TeachingSlideDeck
}

export default function SlideDeckViewer({ deck }: SlideDeckViewerProps) {
  const slideFrameRef = useRef<HTMLDivElement>(null)
  const controlsTimerRef = useRef<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [slideDirection, setSlideDirection] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [areControlsVisible, setAreControlsVisible] = useState(true)
  const reduceMotion = useReducedMotion()
  const canGoPrev = currentPage > 1
  const canGoNext = currentPage < deck.previewPages

  const goToPage = (page: number) => {
    const nextPage = Math.min(deck.previewPages, Math.max(1, page))
    if (nextPage === currentPage) return
    setSlideDirection(nextPage > currentPage ? 1 : -1)
    setCurrentPage(nextPage)
  }

  const goPrev = () => goToPage(currentPage - 1)
  const goNext = () => goToPage(currentPage + 1)

  const showControlsBriefly = () => {
    setAreControlsVisible(true)

    if (controlsTimerRef.current) {
      window.clearTimeout(controlsTimerRef.current)
    }

    controlsTimerRef.current = window.setTimeout(() => {
      setAreControlsVisible(false)
    }, 2000)
  }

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
      showControlsBriefly()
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
        showControlsBriefly()
        goToPage(currentPage - 1)
      }

      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        showControlsBriefly()
        goToPage(currentPage + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentPage])

  useEffect(() => {
    showControlsBriefly()

    return () => {
      if (controlsTimerRef.current) {
        window.clearTimeout(controlsTimerRef.current)
      }
    }
  }, [])

  const controlVisibilityClass = areControlsVisible
    ? 'opacity-100'
    : 'pointer-events-none opacity-0'

  const slideVariants = reduceMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 }
      }
    : {
        enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 72 : -72, scale: 0.985 }),
        center: { opacity: 1, x: 0, scale: 1 },
        exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -72 : 72, scale: 0.985 })
      }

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
            className={`mx-auto mb-3 flex w-full max-w-[1280px] items-center gap-3 transition-opacity duration-300 ${controlVisibilityClass}`}
          >
            <div className="flex h-2 flex-1 gap-1 rounded-full bg-border p-0.5">
              {Array.from({ length: deck.previewPages }).map((_, index) => {
                const page = index + 1
                return (
                  <span
                    key={page}
                    className={`h-full flex-1 rounded-full transition-colors duration-300 ${
                      page <= currentPage ? 'bg-orange' : 'bg-muted/25'
                    }`}
                  />
                )
              })}
            </div>
            <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-black text-text shadow-soft">
              {currentPage} / {deck.previewPages}
            </span>
          </div>

          <div
            ref={slideFrameRef}
            className="slide-fullscreen-frame group relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[28px] border border-border bg-black shadow-soft"
            onMouseMove={showControlsBriefly}
            onPointerMove={showControlsBriefly}
            onFocus={showControlsBriefly}
          >
            <div className="slide-viewport relative mx-auto aspect-video w-full max-w-[1280px] overflow-hidden bg-black">
              <AnimatePresence custom={slideDirection} initial={false} mode="popLayout">
                <motion.img
                  key={`${deck.slug}-${currentPage}`}
                  custom={slideDirection}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 32,
                    mass: 0.86
                  }}
                  src={assetPath(getSlideImagePath(deck.slug, currentPage))}
                  alt={`${deck.title} หน้า ${currentPage}`}
                  className="absolute inset-0 h-full w-full object-contain"
                  loading={currentPage <= 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </AnimatePresence>
            </div>

            <div
              className={`slide-fullscreen-overlay absolute left-4 right-4 top-4 z-20 items-center gap-3 transition-opacity duration-300 ${controlVisibilityClass}`}
            >
              <div className="flex h-2 flex-1 gap-1 rounded-full bg-white/15 p-0.5 backdrop-blur">
                {Array.from({ length: deck.previewPages }).map((_, index) => {
                  const page = index + 1
                  return (
                    <span
                      key={page}
                      className={`h-full flex-1 rounded-full transition-colors duration-300 ${
                        page <= currentPage ? 'bg-orange' : 'bg-white/25'
                      }`}
                    />
                  )
                })}
              </div>
              <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-black text-white shadow-soft backdrop-blur">
                {currentPage} / {deck.previewPages}
              </span>
            </div>

            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              className={`absolute left-4 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-soft backdrop-blur transition hover:-translate-x-0.5 hover:bg-black/60 disabled:pointer-events-none disabled:opacity-0 ${controlVisibilityClass}`}
              aria-label="สไลด์ก่อนหน้า"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              className={`absolute right-4 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white shadow-soft backdrop-blur transition hover:translate-x-0.5 hover:bg-black/60 disabled:pointer-events-none disabled:opacity-0 ${controlVisibilityClass}`}
              aria-label="สไลด์ถัดไป"
            >
              <ChevronRight size={24} />
            </button>

            <div className={`absolute bottom-4 right-4 z-20 transition-opacity duration-300 ${controlVisibilityClass}`}>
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
