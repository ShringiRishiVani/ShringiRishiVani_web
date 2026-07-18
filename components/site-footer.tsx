'use client'

import Link from 'next/link'
import { useLanguage } from '@/lib/i18n'
import { navItems, site } from '@/lib/content'

export function SiteFooter() {
  const { lang, t } = useLanguage()

  return (
    <footer className="mt-16 border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-xl text-primary-foreground"
              >
                ॐ
              </span>
              <span className="font-serif text-lg text-accent">
                {t(site.name)}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t(site.tagline)}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-sm uppercase tracking-widest text-accent">
              {lang === 'hi' ? 'दिशा-निर्देश' : 'Navigate'}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-accent"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-sm uppercase tracking-widest text-accent">
              {lang === 'hi' ? 'संपर्क' : 'Contact'}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>{lang === 'hi' ? 'मुख्य आश्रम, हरिद्वार, उत्तराखण्ड' : 'Main Ashram, Haridwar, Uttarakhand'}</li>
              <li>satsang@shringirishivani.org</li>
              <li>+91 00000 00000</li>
            </ul>
          </div>
        </div>

        <div className="om-divider mt-10" aria-hidden />

        <p className="mt-8 text-center text-xs text-muted-foreground">
          {lang === 'hi'
            ? `© ${new Date().getFullYear()} श्रृंगी ऋषि वाणी। समस्त अधिकार सुरक्षित। गुरुचरणों में समर्पित।`
            : `© ${new Date().getFullYear()} Shringi Rishi Vani. All rights reserved. Offered at the feet of the Guru.`}
        </p>
      </div>
    </footer>
  )
}
