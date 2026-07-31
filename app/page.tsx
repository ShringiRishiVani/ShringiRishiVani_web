import { HomeHero } from '@/components/home/hero'
import { TeachingQuote } from '@/components/home/teaching-quote'
import { HomeExplore } from '@/components/home/explore'
import { HomeLatest, HomeAboutTeaser } from '@/components/home/latest'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TeachingQuote />
      <HomeExplore />
      <HomeLatest />
      <HomeAboutTeaser />
    </>
  )
}
