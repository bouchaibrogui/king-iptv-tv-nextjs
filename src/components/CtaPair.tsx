import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — Magazine/Editorial rule (29 Nov 2026):
 * BUY on top, FREE TRIAL directly underneath, same width.
 * Every button group on the site uses this component; never show one alone.
 */
export default function CtaPair({
  buyHref = BUY_LINK,
  buyLabel = 'BUY NOW',
  trialLabel = 'START MY FREE 24-HOUR TRIAL',
  className = '',
  compact = false,
}: {
  buyHref?: string;
  buyLabel?: string;
  trialLabel?: string;
  className?: string;
  compact?: boolean;
}) {
  const pad = compact ? 'px-4 py-2 text-xs' : 'px-5 py-3 text-sm';
  return (
    <div className={`flex w-full flex-col gap-2.5 ${className}`}>
      <a
        href={buyHref}
        className={`block w-full rounded-full bg-[#4c1d95] text-center font-bold text-white shadow-sm transition hover:bg-[#2e1065] ${pad}`}
      >
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`grad-btn block w-full rounded-full text-center font-bold ${pad}`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
