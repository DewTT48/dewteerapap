'use client'

import ThaiText from '@/components/ThaiText'
import type { TeachingSlideDeck } from '@/data/teachingSlides'
import { getSlideImagePath } from '@/data/teachingSlides'
import { assetPath } from '@/lib/asset-path'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

type SlideDeckViewerProps = {
  deck: TeachingSlideDeck
}

export default function SlideDeckViewer({ deck }: SlideDeckViewerProps) {
  const pages = useMemo(
    () => Array.from({ length: deck.previewPages }, (_, index) => index + 1),
    [deck.previewPages]
  )
  const [currentPage, setCurrentPage] = useState(1)
  const canGoPrev = currentPage > 1
  const canGoNext = currentPage < deck.previewPages

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(deck.previewPages, Math.max(1, page)))
  }

  return (
    <main className="min-h-screen bg-bg px-5 py-8 text-text transition-colors duration-300 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/#teaching-slides"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold text-muted shadow-soft transition hover:-translate-y-0.5 hover:text-orange"
        >
          <ArrowLeft size={17} />
          กลับไปดูตัวอย่างสไลด์
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section>
            <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange">{deck.sourceLabel}</p>
                <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight text-text sm:text-5xl">
                  <ThaiText text={deck.title} />
                </h1>
              </div>
              <div className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-extrabold text-muted shadow-soft">
                หน้า {currentPage} / {deck.previewPages}
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-soft">
              <div className="aspect-video bg-surface-soft">
                <img
                  src={assetPath(getSlideImagePath(deck.slug, currentPage))}
                  alt={`${deck.title} หน้า ${currentPage}`}
                  className="h-full w-full object-contain"
                  loading={currentPage <= 2 ? 'eager' : 'lazy'}
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={!canGoPrev}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-bold text-text shadow-soft transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft size={18} />
                ก่อนหน้า
              </button>
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={!canGoNext}
                className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-bold text-white shadow-[0_18px_38px_var(--accent-shadow)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
              >
                ถัดไป
                <ChevronRight size={18} />
              </button>
            </div>
          </section>

          <aside className="rounded-[28px] border border-border bg-surface p-4 shadow-soft lg:self-start">
            <p className="px-2 text-sm font-extrabold text-muted">
              <ThaiText text="เลือกหน้าตัวอย่าง" />
            </p>
            <div className="mt-4 grid max-h-[620px] grid-cols-2 gap-3 overflow-auto pr-1">
              {pages.map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => goToPage(page)}
                  className={`overflow-hidden rounded-2xl border bg-surface text-left transition hover:-translate-y-0.5 ${
                    page === currentPage ? 'border-orange ring-2 ring-orange/20' : 'border-border'
                  }`}
                >
                  <img
                    src={assetPath(getSlideImagePath(deck.slug, page))}
                    alt={`${deck.title} thumbnail ${page}`}
                    className="aspect-video w-full object-cover"
                    loading={page <= 4 ? 'eager' : 'lazy'}
                  />
                  <span className="block px-3 py-2 text-xs font-extrabold text-muted">
                    หน้า {page}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
