'use client'

import Link from 'next/link'
import {
  Video,
  Headphones,
  Mic,
  BookOpen,
  Images,
  CalendarDays,
  Heart,
  Mail,
} from 'lucide-react'
import { useLanguage, type Bilingual } from '@/lib/i18n'

type Section = {
  href: string
  icon: typeof Video
  title: Bilingual
  desc: Bilingual
}

const sections: Section[] = [
  {
    href: '/video',
    icon: Video,
    title: { hi: 'वीडियो प्रवचन', en: 'Video Discourses' },
    desc: {
      hi: 'गुरुदेव के दिव्य प्रवचनों का सजीव दर्शन।',
      en: 'Watch the divine discourses of Gurudev.',
    },
  },
  {
    href: '/audio',
    icon: Headphones,
    title: { hi: 'ऑडियो वाणी', en: 'Audio Teachings' },
    desc: {
      hi: 'कहीं भी, कभी भी सुनने योग्य अमृतवाणी।',
      en: 'Nectar-like teachings to listen anytime, anywhere.',
    },
  },
  {
    href: '/podcast',
    icon: Mic,
    title: { hi: 'पॉडकास्ट', en: 'Podcast' },
    desc: {
      hi: 'साप्ताहिक सत्संग चर्चा एवं प्रेरक संवाद।',
      en: 'Weekly satsang episodes and inspiring conversations.',
    },
  },
  {
    href: '/books',
    icon: BookOpen,
    title: { hi: 'ग्रंथ एवं पुस्तकें', en: 'Books & Scriptures' },
    desc: {
      hi: 'गुरुवाणी पर आधारित प्रकाशित ग्रंथों का संग्रह।',
      en: 'A collection of published works based on the teachings.',
    },
  },
  {
    href: '/gallery',
    icon: Images,
    title: { hi: 'चित्र दीर्घा', en: 'Photo Gallery' },
    desc: {
      hi: 'गुरुदेव एवं आयोजनों के दुर्लभ चित्र।',
      en: 'Rare photographs of Gurudev and the events.',
    },
  },
  {
    href: '/events',
    icon: CalendarDays,
    title: { hi: 'आयोजन', en: 'Events' },
    desc: {
      hi: 'आगामी सत्संग, शिविर एवं उत्सव।',
      en: 'Upcoming satsangs, retreats and celebrations.',
    },
  },
  {
    href: '/donate',
    icon: Heart,
    title: { hi: 'सहयोग', en: 'Contribute' },
    desc: {
      hi: 'सेवा कार्यों में अपना सहयोग प्रदान करें।',
      en: 'Support the seva and preservation of the teachings.',
    },
  },
  {
    href: '/connect',
    icon: Mail,
    title: { hi: 'संपर्क करें', en: 'Connect' },
    desc: {
      hi: 'हमसे जुड़ें एवं अपने विचार साझा करें।',
      en: 'Reach out and share your thoughts with us.',
    },
  },
]

export function HomeExplore() {
  const { lang, t } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <h2 className="font-serif text-3xl text-accent sm:text-4xl">
          {lang === 'hi' ? 'साधना के मार्ग' : 'Paths of Practice'}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          {lang === 'hi'
            ? 'गुरुवाणी को अनेक रूपों में अनुभव करें एवं अपनी आध्यात्मिक यात्रा को समृद्ध बनाएं।'
            : 'Experience the teachings in many forms and enrich your spiritual journey.'}
        </p>
        <div className="om-divider mt-6" aria-hidden />
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map(({ href, icon: Icon, title, desc }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-4 font-serif text-xl text-accent">{t(title)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t(desc)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
