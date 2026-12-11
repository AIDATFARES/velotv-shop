'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * VeloTV mark: a bold dark V with a dot on a solid lime rounded square.
 * Same drawing as public/brand/velotv-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ls-logo__mark">
      <rect width="64" height="64" rx="14" fill="#c6f432" />
      <path d="M16 19l16 28 16-28" fill="none" stroke="#121314" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="16" r="3.2" fill="#121314" />
    </svg>
  );
}

/** VeloTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="ls-logo" aria-label="VeloTV, home" onClick={onClick}>
      <LogoMark />
      <span className="ls-logo__text">
        <span className="ls-logo__name">Velo</span>
        <span className="ls-logo__sub">TV</span>
      </span>
    </Link>
  );
}
