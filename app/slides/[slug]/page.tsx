import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import SlideDeckViewer from '@/components/SlideDeckViewer'
import { getTeachingSlideDeck, teachingSlideDecks } from '@/data/teachingSlides'
import { notFound } from 'next/navigation'

type SlidePageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return teachingSlideDecks.map((deck) => ({ slug: deck.slug }))
}

export async function generateMetadata({ params }: SlidePageProps) {
  const { slug } = await params
  const deck = getTeachingSlideDeck(slug)

  return {
    title: deck ? `${deck.title} | Dew Teerapap` : 'Slide Preview | Dew Teerapap'
  }
}

export default async function SlidePreviewPage({ params }: SlidePageProps) {
  const { slug } = await params
  const deck = getTeachingSlideDeck(slug)

  if (!deck) notFound()

  return (
    <>
      <Navbar />
      <SlideDeckViewer deck={deck} />
      <Footer />
    </>
  )
}
