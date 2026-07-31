'use client'

import Image from 'next/image'
import { BookOpen, ShoppingCart } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { useLanguage } from '@/lib/i18n'
import { books } from '@/lib/content'

export default function BooksPage() {
  const { lang, t } = useLanguage()

  const formatPrice = (n: number) =>
    new Intl.NumberFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(n)

  return (
    <>
      <PageHeader
        title={{ hi: 'ग्रंथ एवं पुस्तकें', en: 'Books & Scriptures' }}
        subtitle={{
          hi: 'गुरुवाणी पर आधारित प्रकाशित ग्रंथों को प्राप्त कर अपनी साधना को समृद्ध बनाएं।',
          en: 'Enrich your practice with published works rooted in the teachings of Gurudev.',
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book) => (
            <article
              key={book.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <Image
                  src={book.cover || '/placeholder.svg'}
                  alt={t(book.title)}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-lg text-accent">
                  {t(book.title)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {t(book.description)}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden />
                    {book.pages} {lang === 'hi' ? 'पृष्ठ' : 'pages'}
                  </span>
                  <span>{t(book.language)}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-serif text-xl text-accent">
                    {formatPrice(book.price)}
                  </span>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <ShoppingCart className="h-4 w-4" aria-hidden />
                    {lang === 'hi' ? 'खरीदें' : 'Buy'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 rounded-xl border border-dashed border-border bg-secondary/40 p-6 text-center text-sm text-muted-foreground">
          {lang === 'hi'
            ? 'ऑनलाइन भुगतान एवं शिपिंग सुविधा शीघ्र ही आरम्भ होगी। तब तक आश्रम कार्यालय से संपर्क करें।'
            : 'Online payment and shipping will begin soon. Until then, please contact the ashram office to order.'}
        </p>
      </section>
    </>
  )
}
