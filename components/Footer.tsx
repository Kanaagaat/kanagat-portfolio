import Link from 'next/link';
import type { Profile } from '@/lib/content';
import { localePath, type Locale } from '@/lib/i18n';

export function Footer({ locale, profile, label }: { locale: Locale; profile: Profile; label: string }) {
  return (
    <footer className="footer">
      <div className="wrap footer__bar">
        <span className="note" style={{ fontSize: 12 }}>
          © 2026 {profile.name} · {profile.location}
        </span>
        <Link href={localePath(locale, '/#top')} className="link-mono" style={{ fontSize: 12, borderBottom: 0 }}>
          {label}
        </Link>
      </div>
    </footer>
  );
}
