'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, Languages } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/lib/i18n'
import { navItems, site } from '@/lib/content'

export function SiteHeader() {
  const pathname = usePathname()
  const { lang, toggle, t } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-xl text-primary-foreground"
          >
            ॐ
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg text-accent">{t(site.name)}</span>
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
              {lang === 'hi' ? 'Shringi Rishi Vani' : 'श्रृंगी ऋषि वाणी'}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-secondary text-accent'
                    : 'text-foreground/80 hover:bg-secondary hover:text-accent',
                )}
              >
                {t(item.label)}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:border-primary hover:text-accent"
            aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें'}
          >
            <Languages className="h-4 w-4" aria-hidden />
            <span>{lang === 'hi' ? 'EN' : 'हिं'}</span>
          </button>

          <button
            type="button"
            className="lg:hidden rounded-md border border-border p-2 text-foreground/80"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-3 sm:px-6">
            {navItems.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'bg-secondary text-accent'
                      : 'text-foreground/80 hover:bg-secondary',
                  )}
                >
                  {t(item.label)}
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
