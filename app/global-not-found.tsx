import type { Metadata } from 'next';
import { Bricolage_Grotesque, Space_Mono } from 'next/font/google';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', weight: ['800'] });
const mono = Space_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['700'] });

export const metadata: Metadata = {
  title: '404 — Kanagat Sauranbay',
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <main className="wrap" style={{ minHeight: '100dvh', display: 'grid', placeContent: 'center', gap: 24, textAlign: 'center' }}>
          <span className="eyebrow">404</span>
          <h1 className="h1" style={{ margin: 0 }}>
            Page not found
            <br />
            <span className="hl-cobalt">Страница не найдена</span>
          </h1>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/" className="btn btn--primary">
              Home →
            </a>
            <a href="/ru" className="btn btn--ghost">
              На главную →
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
