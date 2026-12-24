'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems, site } from '@/lib/site';
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from './icons';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    };
    // Rotating or resizing past the desktop breakpoint hides the toggle, so close the menu too.
    const desktop = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };
    // Content behind the full-height menu must not be reachable by keyboard.
    const behind = document.querySelectorAll<HTMLElement>('main, footer');

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);
    document.body.classList.add('overflow-hidden');
    behind.forEach((element) => element.setAttribute('inert', ''));
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
      document.body.classList.remove('overflow-hidden');
      behind.forEach((element) => element.removeAttribute('inert'));
    };
  }, [isMenuOpen]);

  const isActive = (href: string) => !href.includes('#') && pathname === href;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      {/* Contact bar, desktop only */}
      <div className="hidden bg-brand-navy text-sm text-white md:block">
        <div className="container-page flex items-center justify-end gap-6 py-2">
          {site.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className="flex items-center gap-2 hover:text-brand-sky">
              <PhoneIcon className="h-4 w-4" />
              <span className="sr-only">{phone.label}: </span>
              {phone.display}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand-sky">
            <MailIcon className="h-4 w-4" />
            {site.email}
          </a>
        </div>
      </div>

      <div className="container-page flex items-center justify-between py-3">
        <Link href="/" aria-label={`${site.name} – Startseite`} className="flex items-center gap-3">
          <Image src="/images/logo.svg" alt="" width={56} height={56} priority className="h-12 w-12 sm:h-14 sm:w-14" />
          <span className="font-display text-lg font-bold text-brand-navy">
            Potera <span className="hidden font-medium text-slate-500 sm:inline">Reinigungsdienste</span>
          </span>
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`border-b-2 py-1 font-semibold transition-colors hover:text-brand-deep ${
                isActive(item.href) ? 'border-brand-sky text-brand-deep' : 'border-transparent text-brand-navy'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary px-5 py-2.5 text-sm">
            Angebot einholen
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="rounded-lg p-2 text-brand-navy md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-white md:hidden"
      >
        <nav aria-label="Mobile Navigation" className="container-page flex flex-col py-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="border-b border-slate-100 py-4 font-display text-xl font-semibold text-brand-navy"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-8 space-y-4 text-brand-navy">
            {site.phones.map((phone) => (
              <a key={phone.href} href={phone.href} className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 text-brand-deep" />
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-3">
              <MailIcon className="h-5 w-5 text-brand-deep" />
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
