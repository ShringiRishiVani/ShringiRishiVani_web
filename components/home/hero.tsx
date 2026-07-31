'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { useLanguage } from '@/lib/i18n'

export function HomeHero() {
  const { lang, t } = useLanguage()

  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
            <span aria-hidden>ॐ</span>
            {lang === 'hi' ? 'दिव्य वाणी' : 'Divine Teachings'}
          </span>

          <h1 className="mt-6 text-balance font-serif text-4xl leading-tight text-accent sm:text-5xl lg:text-6xl">
            {t({
              hi: 'श्रृंगी ऋषि वाणी',
              en: 'Shringi Rishi Vani',
            })}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80 lg:mx-0">
            {t({
              hi: 'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज की अमृतमयी वाणी, प्रवचन एवं सत्संग — आत्मज्ञान एवं शांति के पथ पर एक दिव्य यात्रा।',
              en: 'The nectar-like teachings, discourses and satsang of Brahmarshi Krishna Dutt Ji Maharaj — a divine journey on the path of self-knowledge and peace.',
            })}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="/video"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Play className="h-4 w-4" aria-hidden />
              {lang === 'hi' ? 'प्रवचन देखें' : 'Watch Discourses'}
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 font-medium text-accent transition-colors hover:border-primary"
            >
              {lang === 'hi' ? 'गुरुदेव के विषय में' : 'About Gurudev'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto max-w-sm lg:max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-primary/10" aria-hidden />
          <div className="relative overflow-hidden rounded-[1.5rem] border-4 border-background shadow-2xl">
            <Image
              src="/images/gurudev-portrait.jpg"
              alt={
                lang === 'hi'
                  ? 'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज'
                  : 'Brahmarshi Krishna Dutt Ji Maharaj'
              }
              width={640}
              height={820}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-4 text-center font-serif text-sm text-muted-foreground">
            {t({
              hi: 'पूज्यपाद गुरुदेव ब्रह्मर्षि कृष्ण दत्त जी महाराज',
              en: 'Brahmarshi Krishna Dutt Ji Maharaj',
            })}
          </p>
        </div>
      </div>
    </section>
  )
}
