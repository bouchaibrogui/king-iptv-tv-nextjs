import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import CtaPair from '@/components/CtaPair';
import { StartGuide } from '@/components/Sections';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { BASIC_PLANS, CHANNELS, HOME_FAQ, PREMIUM_PLANS, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'King IPTV | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://king-iptv-tv.com/', languages: { en: 'https://king-iptv-tv.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const returnPolicy30 = { ...returnPolicy7, merchantReturnDays: 30 };
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'King IPTV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://king-iptv-tv.com/hero-king.jpg',
  brand: { '@type': 'Brand', name: 'King IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'King IPTV',
  url: 'https://king-iptv-tv.com/',
  logo: 'https://king-iptv-tv.com/logo-king.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@king-iptv-tv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@king-iptv-tv.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

/** Magazine pricing: table-style rows, not grid cards. One row per plan. */
function PricingRows() {
  const tierRows = (tier: 'Premium' | 'Basic', plans: typeof PREMIUM_PLANS, channels: string, quality: string) => (
    <>
      <tr className="bg-[#ede9fe]">
        <th colSpan={5} className="p-3 text-left font-serif text-base font-bold text-[#2e1065]">{tier} — {channels} channels, {quality}</th>
      </tr>
      {plans.map((p) => (
        <tr key={`${tier}-${p.name}`} className="border-t border-slate-200 align-middle hover:bg-[#fff7ed]">
          <td className="p-3 font-bold text-slate-900">{tier} — {p.name}</td>
          <td className="p-3 text-slate-600">{channels}</td>
          <td className="p-3 text-slate-600">{quality}</td>
          <td className="p-3 font-serif text-xl font-bold text-slate-900">{'$'}{p.price.toFixed(2)}{p.perMonth ? <span className="block text-xs font-normal text-slate-500">{p.perMonth}</span> : null}</td>
          <td className="w-44 p-3">
            <CtaPair
              compact
              buyHref={waLink(`Hello King IPTV, I want the ${tier} ${p.name} plan ($${p.price}). Please activate my subscription, thank you.`)}
              buyLabel="Buy Now"
              trialLabel="Start Free Trial"
            />
          </td>
        </tr>
      ))}
    </>
  );
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#2e1065] text-left text-white">
            <th className="p-3">Plan</th>
            <th className="p-3">Channels</th>
            <th className="p-3">Quality</th>
            <th className="p-3">Price</th>
            <th className="p-3">Get started</th>
          </tr>
        </thead>
        <tbody>
          {tierRows('Premium', PREMIUM_PLANS, '57,000+', 'HD / FHD / 4K / 8K')}
          {tierRows('Basic', BASIC_PLANS, '10,000+', 'HD / FHD')}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-slate-500">Every plan starts with a free 24-hour trial — no card details needed. Buy is on top, trial directly underneath, on every row.</p>
    </div>
  );
}

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — magazine: headline + featured-review card beside it */}
      <section className="relative overflow-hidden">
        <Image
          src="/hero-king.jpg"
          alt="King IPTV — 4K sports and movies at home"
          fill
          className="kenburns object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold-light sm:text-sm sm:tracking-[0.3em]">MORE THAN 185,000+ STREAMS</p>
            <h1 className="mt-4 max-w-3xl font-serif text-[2.75rem] font-bold leading-[1.08] tracking-wide text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] sm:text-6xl lg:text-7xl">
              <span className="block">Catch every game,</span>
              <span className="grad-text block whitespace-nowrap pb-1">every show, live</span>
              <span className="mt-1 block text-[0.58em] leading-[1.3] tracking-wide text-white/90">— King IPTV in 4K &amp; 8K</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
            </p>
            <div className="mt-8 max-w-md">
              <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" />
            </div>
            <p className="mt-4"><Link href="/plans" className="font-bold text-white underline decoration-[#ffa51f] decoration-2 underline-offset-4">SEE PLANS &amp; PRICES →</Link></p>
            <p className="mt-4 text-sm text-gray-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ WhatsApp support &nbsp;•&nbsp; ✓ Cancel anytime</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
          </div>
          <aside className="ed-card p-6" aria-label="Featured review">
            <p className="text-xs font-bold tracking-[0.25em] text-[#4c1d95]">★ FEATURED REVIEW</p>
            <h2 className="mt-2 font-serif text-2xl font-bold leading-snug text-slate-900">King IPTV Review: the verdict in 30 seconds</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
              <li>✓ <strong className="text-slate-900">57,000+ channels</strong>, 185,000+ movies, 49,000+ series in 4K and 8K on Premium.</li>
              <li>✓ <strong className="text-slate-900">Premium from $19.99 a month</strong> — $99.99 a year, about $8.33 a month.</li>
              <li>✓ <strong className="text-slate-900">Free 24-hour trial, no card</strong> — test it on your own TV first.</li>
              <li>✓ Works on Firestick, Samsung and LG TVs, Android TV, Apple TV and phones.</li>
            </ul>
            <p className="mt-4"><Link href="/blog/king-iptv-review" className="font-bold text-[#4c1d95] underline decoration-[#ffa51f] decoration-2 underline-offset-4">Read the full King IPTV review →</Link></p>
            <hr className="my-5 border-slate-200" />
            <p className="text-xs font-bold tracking-[0.25em] text-[#e07b00]">TONIGHT ON TV</p>
            <ul className="mt-3 space-y-2">
              {TONIGHT.slice(0, 3).map((t) => (
                <li key={t.ch + t.time} className="flex gap-3 text-sm">
                  <span className="w-16 shrink-0 font-serif font-bold text-[#4c1d95]">{t.time}</span>
                  <span><strong className="text-slate-900">{t.ch}</strong> <span className="text-slate-500">— {t.show}</span></span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Service statistics">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Counter value={57000} suffix="+" label="Live channels" />
          <Counter value={185000} suffix="+" label="Movies &amp; series" />
          <Counter value={49000} suffix="+" label="Series in the library" />
          <Counter value={24} suffix="h" label="Free trial on WhatsApp" />
        </div>
      </section>

      {/* CHANNEL MARQUEE */}
      <section className="overflow-hidden border-y border-slate-200 py-4" aria-label="Channels">
        <div className="marquee-track gap-8">
          {[...CHANNELS, ...CHANNELS].map((c, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{c}</span>
          ))}
        </div>
      </section>

      {/* PRICING — table-style rows */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-bold tracking-[0.3em] text-[#4c1d95]">OUR IPTV PLANS</p>
        <h2 className="mt-2 font-serif text-4xl font-bold text-slate-900">Plans &amp; prices, <span className="grad-text">row by row</span></h2>
        <p className="mt-2 max-w-2xl text-slate-500">Every plan, every price, in one table. Buy is on top and the free trial sits directly underneath it, on every row — pick a plan, or test it free first.</p>
        <div className="mt-8"><PricingRows /></div>
        <p className="mt-6 text-center"><Link href="/plans" className="font-bold text-[#4c1d95] underline decoration-[#ffa51f] decoration-2 underline-offset-4">See the full plans page →</Link></p>
      </section>

      {/* COMPARISON */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-bold tracking-[0.3em] text-[#4c1d95]">THE COMPARISON</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">King IPTV vs the alternatives</h2>
        <p className="mt-2 max-w-2xl text-slate-500">The honest comparison: what you get, what you pay, and what is missing elsewhere.</p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#2e1065] text-left text-white">
                <th className="p-3">Feature</th>
                <th className="p-3">King IPTV Premium</th>
                <th className="p-3">King IPTV Basic</th>
                <th className="p-3">Cable TV (typical)</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Live channels</td><td className="p-3">57,000+</td><td className="p-3">10,000+</td><td className="p-3">100s, varies by package</td></tr>
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Movies &amp; series on demand</td><td className="p-3">185,000+ movies, 49,000+ series</td><td className="p-3">80,000 VOD</td><td className="p-3">On-demand extra</td></tr>
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Sports &amp; PPV</td><td className="p-3">All sports &amp; PPV included</td><td className="p-3">Main sports only</td><td className="p-3">Main sports; PPV extra</td></tr>
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Picture quality</td><td className="p-3">HD / FHD / 4K / 8K</td><td className="p-3">HD / FHD</td><td className="p-3">HD / 4K on some packages</td></tr>
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Premium movie channels</td><td className="p-3">HBO, Showtime, Starz</td><td className="p-3">—</td><td className="p-3">Extra, per channel</td></tr>
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Price from</td><td className="p-3">$19.99/month, $99.99/year</td><td className="p-3">$14.99/month, $59.99/year</td><td className="p-3">Higher — often several times the IPTV price</td></tr>
              <tr className="border-t border-slate-200"><td className="p-3 font-bold text-slate-900">Free trial</td><td className="p-3">24 hours, no card</td><td className="p-3">24 hours, no card</td><td className="p-3">No free trial</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          <Link href="/blog/king-iptv-vs-helix-iptv" className="font-bold text-[#4c1d95]">King IPTV vs Helix IPTV →</Link>
          {' · '}
          <Link href="/blog/king-iptv-alternatives" className="font-bold text-[#4c1d95]">All King IPTV alternatives →</Link>
        </p>
      </section>

      {/* INSTALL — timeline */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <p className="text-xs font-bold tracking-[0.3em] text-[#4c1d95]">SETUP, IN ORDER</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">Get started in 3 steps</h2>
        <StartGuide />
        <p className="mt-2 text-center"><Link href="/install" className="font-bold text-[#4c1d95] underline decoration-[#ffa51f] decoration-2 underline-offset-4">Full installation guide for every device →</Link></p>
        <div className="mx-auto mt-8 max-w-md">
          <CtaPair />
        </div>
      </section>

      {/* TRUST — TRY BEFORE YOU PAY */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-xs font-bold tracking-[0.3em] text-[#4c1d95]">TRY BEFORE YOU PAY</p>
        <h2 className="mx-auto mt-2 max-w-3xl text-center font-serif text-3xl font-bold text-slate-900">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['No card details needed', 'Start the free trial with no payment information.'],
            ['Refund policy', 'If the service does not work and support cannot fix it, you can ask for a refund — see the Refund Policy page for the details.'],
            ['WhatsApp support', 'Message us on WhatsApp for help with setup, including free remote installation.'],
            ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
          ].map(([t, d]) => (
            <div key={t} className="ed-card p-5">
              <h3 className="font-serif text-base font-bold text-slate-900">{t}</h3>
              <p className="mt-1 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <CtaPair trialLabel="START MY FREE TRIAL" />
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-center font-serif text-3xl font-bold text-slate-900">Why King IPTV</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Premium sports & PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
            ['True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
            ['WhatsApp support', 'Message us on WhatsApp for help in English — including free remote installation.'],
          ].map(([t, d]) => (
            <div key={t} className="ed-card p-6">
              <h3 className="font-serif text-lg font-bold text-slate-900" dangerouslySetInnerHTML={{ __html: t }} />
              <p className="mt-2 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES — horizontal list cards */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-bold tracking-[0.3em] text-[#4c1d95]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 space-y-5">
          {featured.map((a) => (
            <article key={a.slug} className="ed-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <Link href={`/blog/${a.slug}`} className="shrink-0">
                <Image src={a.image} alt={a.title} width={240} height={135} className="h-28 w-full object-cover sm:w-44" loading="lazy" />
              </Link>
              <div>
                <h3 className="font-serif text-xl font-bold leading-snug text-slate-900">
                  <Link href={`/blog/${a.slug}`} className="hover:text-[#4c1d95]">{a.title}</Link>
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">{a.metaDescription}</p>
                <p className="mt-2"><Link href={`/blog/${a.slug}`} className="text-sm font-bold text-[#4c1d95]">Read the guide →</Link></p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8"><Link href="/blog" className="font-bold text-[#4c1d95] underline decoration-[#ffa51f] decoration-2 underline-offset-4">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="text-center font-serif text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="ed-card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <CtaPair trialLabel="START MY FREE TRIAL" />
        </div>
      </section>
    </>
  );
}
