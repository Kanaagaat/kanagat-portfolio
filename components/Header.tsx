'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { UI } from '@/lib/content';
import { LOCALE_COOKIE, localePath, locales, switchLocalePath, type Locale } from '@/lib/i18n';

export function Header({ locale, labels, name }: { locale: Locale; labels: UI['nav']; name: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const href = (path: string) => localePath(locale, path);

  const links = [
    { path: '/#projects', label: labels.projects },
    { path: '/#about', label: labels.about },
    { path: '/#skills', label: labels.skills },
    { path: '/#experience', label: labels.experience, mobile: labels.experienceMobile },
  ];

  const switcher = (
    <nav className="lang" aria-label={labels.language}>
      {locales.map((l) => (
        <a
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={l}
          aria-current={l === locale}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
          }}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="header">
      <div className="wrap header__bar">
        <Link href={href('/')} className="brand" onClick={close}>
          <span className="star">*</span>
          <span className="brand__name">{name}</span>
        </Link>
        <div className="header__right">
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.path} href={href(l.path)} className="nav__link">
                {l.label}
              </Link>
            ))}
            <Link href={href('/#contact')} className="nav__cta">
              {labels.contact}
            </Link>
          </nav>
          {switcher}
          <button
            type="button"
            className="burger"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.path} href={href(l.path)} onClick={close}>
              {l.mobile ?? l.label}
            </Link>
          ))}
          <Link href={href('/#contact')} className="mobile-nav__cta" onClick={close}>
            {labels.contact}
          </Link>
        </nav>
      )}
    </header>
  );
}
