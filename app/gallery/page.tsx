'use client'

import Image from 'next/image'
import { useState } from 'react'
import { X } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { useLanguage, type Bilingual } from '@/lib/i18n'

type Photo = { src: string; caption: Bilingual; span?: boolean }

const photos: Photo[] = [
  {
    src: '/images/gurudev-portrait.jpg',
    caption: { hi: 'पूज्यपाद गुरुदेव', en: 'Pujyapad Gurudev' },
    span: true,
  },
  {
    src: '/images/gurudev-meditation.jpeg',
    caption: { hi: 'ध्यानमग्न मुद्रा', en: 'In Meditation' },
  },
  {
    src: '/images/gurudev-discourse.jpg',
    caption: { hi: 'प्रवचन के क्षण', en: 'During a Discourse' },
  },
  {
    src: '/images/brahmachari-krishndatt.jpeg',
    caption: { hi: 'ब्रह्मचारी कृष्णदत्त जी', en: 'Brahmachari Krishndatt Ji' },
  },
  {
    src: '/images/guru-seated.jpeg',
    caption: { hi: 'शांत मुद्रा में', en: 'In Repose' },
  },
  {
    src: '/images/gurudev-outdoor.jpg',
    caption: { hi: 'प्रकृति के सान्निध्य में', en: 'Amid Nature' },
    span: true,
  },
]

export default function GalleryPage() {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState<Photo | null>(null)

  return (
    <>
      <PageHeader
        title={{ hi: 'चित्र दीर्घा', en: 'Photo Gallery' }}
        subtitle={{
          hi: 'गुरुदेव एवं सत्संग आयोजनों के दुर्लभ एवं पावन चित्र।',
          en: 'Rare and sacred photographs of Gurudev and the satsang gatherings.',
        }}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {photos.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(photo)}
              className={`group relative overflow-hidden rounded-xl border border-border ${
                photo.span ? 'col-span-2 md:col-span-1 md:row-span-2' : ''
              }`}
            >
              <Image
                src={photo.src || '/placeholder.svg'}
                alt={t(photo.caption)}
                width={600}
                height={photo.span ? 800 : 600}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
                {t(photo.caption)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t(active.caption)}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label={lang === 'hi' ? 'बंद करें' : 'Close'}
            onClick={() => setActive(null)}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-3xl">
            <Image
              src={active.src || '/placeholder.svg'}
              alt={t(active.caption)}
              width={1000}
              height={1200}
              className="max-h-[80vh] w-auto rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-center font-serif text-white">
              {t(active.caption)}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
