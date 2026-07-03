'use client'

import LineBreakText from '@/components/LineBreakText'
import ThaiText from '@/components/ThaiText'
import { fadeUp, stagger } from '@/components/motion'
import { getSlideImagePath, teachingSlideDecks } from '@/data/teachingSlides'
import { assetPath } from '@/lib/asset-path'
import { motion } from 'framer-motion'
import { ArrowUpRight, Images } from 'lucide-react'
import Link from 'next/link'

export default function SlidePreviewSection() {
  return (
    <section id="teaching-slides" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <motion.div variants={fadeUp} className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange">Teaching Slides</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-text sm:text-5xl">
              <LineBreakText lines={['ตัวอย่างสไลด์', 'การสอน']} />
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-muted">
            <ThaiText text="ตัวอย่างบางส่วนจากสไลด์ที่ใช้สอนจริง เพื่อให้เห็นวิธีคิด เนื้อหา และรูปแบบการเรียนรู้ก่อนคุยงาน" />
          </p>
        </motion.div>

        <motion.div variants={stagger} className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {teachingSlideDecks.map((deck, index) => (
            <motion.div key={deck.slug} variants={fadeUp}>
              <Link
                href={`/slides/${deck.slug}/`}
                className="group block h-full overflow-hidden rounded-[24px] border border-border bg-surface shadow-soft transition hover:-translate-y-1 hover:shadow-lift focus:outline-none focus:ring-2 focus:ring-orange/30"
              >
                <div className="relative aspect-video overflow-hidden bg-surface-soft">
                  <img
                    src={assetPath(getSlideImagePath(deck.slug, deck.coverPage))}
                    alt={`หน้าปกสไลด์ ${deck.title}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading={index < 3 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/92 px-3 py-1.5 text-xs font-extrabold text-text shadow-soft backdrop-blur">
                    <Images size={14} />
                    {deck.previewPages} หน้า preview
                  </div>
                </div>
                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-extrabold text-orange">
                      {deck.type}
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange/10 text-orange transition group-hover:translate-x-1">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <h3 className="text-xl font-black leading-tight text-text">
                    <ThaiText text={deck.title} />
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    <ThaiText text={deck.description} />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
