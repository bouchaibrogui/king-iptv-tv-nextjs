'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      {/* Magazine utility bar */}
      <div className="bg-[#2e1065] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-1.5 text-xs">
          <a href={`mailto:${EMAIL}`} className="font-semibold tracking-wide hover:text-[#ffd88a]">{EMAIL}</a>
          <span className="flex flex-wrap items-center gap-x-5">
            <a href={TRIAL_LINK} className="font-semibold tracking-wide hover:text-[#ffd88a]">WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={TRIAL_LINK} className="font-bold tracking-wide text-[#ffd88a] hover:text-white">24H FREE TRIAL →</a>
          </span>
        </div>
      </div>
      <div className="border-b-2 border-[#ffa51f] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex items-center" aria-label="King IPTV home">
            <Image src="/logo-king.svg" alt="King IPTV logo" width={190} height={43} className="h-10 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`font-serif text-sm font-bold tracking-wide ${pathname === n.href ? 'text-[#4c1d95] underline decoration-[#ffa51f] decoration-2 underline-offset-4' : 'text-slate-700 hover:text-[#4c1d95]'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden w-44 shrink-0 sm:block">
            <CtaPair compact />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-200 px-4 py-3 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-serif font-bold text-slate-800">
                {n.label}
              </Link>
            ))}
            <div className="mt-3 max-w-xs">
              <CtaPair compact />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
