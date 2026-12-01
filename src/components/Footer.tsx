import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, WHATSAPP_DISPLAY } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-[#2e1065] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-[#ffd88a]">KING IPTV — MAGAZINE OF PREMIUM TV</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-bold leading-snug">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-purple-200">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
        <div className="mx-auto mt-6 max-w-md">
          <CtaPair />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo-king.svg" alt="King IPTV logo" width={190} height={43} className="h-10 w-auto rounded bg-white px-2 py-1" loading="lazy" />
          <p className="mt-4 text-sm leading-relaxed text-purple-200">
            King IPTV review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="font-serif text-base font-bold tracking-wide text-[#ffd88a]">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-purple-100">
            <li><Link href="/about" className="hover:text-white hover:underline">About King IPTV</Link></li>
            <li><Link href="/plans" className="hover:text-white hover:underline">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white hover:underline">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white hover:underline">Blog</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white hover:underline">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white hover:underline">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white hover:underline">Terms of service</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white hover:underline">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-serif text-base font-bold tracking-wide text-[#ffd88a]">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-purple-100">
            <li><Link href="/contact" className="hover:text-white hover:underline">Contact</Link></li>
            <li><Link href="/plans" className="hover:text-white hover:underline">24h free trial — see plans</Link></li>
            <li><Link href="/installation-help" className="hover:text-white hover:underline">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-white hover:underline">Installation guide</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white hover:underline">4K Media TV</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white hover:underline">Refund policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-serif text-base font-bold tracking-wide text-[#ffd88a]">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-purple-100">
            <li>WhatsApp {WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white hover:underline">{EMAIL}</a></li>
            <li><Link href="/contact" className="hover:text-white hover:underline">Contact page</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-xs leading-relaxed text-purple-200">
        © 2026 King IPTV. All rights reserved. Not affiliated with King IPTV — an independent review and setup guide. <Link href="/disclaimer" className="font-bold text-[#ffd88a] hover:text-white">Disclaimer</Link>
      </div>
    </footer>
  );
}
