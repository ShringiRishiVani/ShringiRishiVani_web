'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'
import { videoPravachans } from '@/lib/content'
import { DiscourseCard } from '@/components/discourse-card'

export function HomeLatest() {
  const { lang } = useLanguage()
  const latest = videoPravachans.slice(0, 3)

  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl text-accent sm:text-4xl">
              {lang === 'hi' ? 'नवीनतम प्रवचन' : 'Latest Discourses'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {lang === 'hi'
                ? 'हाल ही में जोड़े गए दिव्य प्रवचन।'
                : 'Recently added divine discourses.'}
            </p>
          </div>
          <Link
            href="/video"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent"
          >
            {lang === 'hi' ? 'सभी देखें' : 'View all'}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latest.map((item) => (
            <DiscourseCard key={item.id} item={item} media="video" />
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeAboutTeaser() {
  const { lang, t } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/images/gurudev-meditation.jpeg"
              alt=""
              width={400}
              height={400}
              className="mt-8 aspect-[3/4] w-full rounded-xl border border-border object-cover"
            />
            <Image
              src="/images/gurudev-discourse.jpg"
              alt=""
              width={400}
              height={400}
              className="aspect-[3/4] w-full rounded-xl border border-border object-cover"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <span className="text-xs font-medium uppercase tracking-widest text-primary">
            {lang === 'hi' ? 'गुरु परंपरा' : 'The Lineage'}
          </span>
          <h2 className="mt-3 text-balance font-serif text-3xl text-accent sm:text-4xl">
            {t({
              hi: 'एक जीवन, सत्य को समर्पित',
              en: 'A Life Devoted to Truth',
            })}
          </h2>
          <p className="mt-4 leading-relaxed text-foreground/80">
            {t({
              hi: 'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज ने अपना संपूर्ण जीवन आत्मज्ञान, ध्यान एवं मानव कल्याण को समर्पित किया। उनकी वाणी आज भी असंख्य साधकों के हृदय में प्रकाश जगाती है।',
              en: 'Brahmarshi Krishna Dutt Ji Maharaj devoted his entire life to self-knowledge, meditation and the welfare of humanity. His words continue to kindle light in the hearts of countless seekers.',
            })}
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            {lang === 'hi' ? 'जीवन यात्रा पढ़ें' : 'Read the Journey'}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
