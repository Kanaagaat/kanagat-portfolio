import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Bricolage_Grotesque, Geologica, IBM_Plex_Mono, Karla, Onest, Space_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { ChatWidget } from '@/components/ChatWidget';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { getContent } from '@/lib/content';
import { agentEnabled } from '@/lib/flags';
import { hasLocale, locales } from '@/lib/i18n';
import '../globals.css';

// Latin faces from the design, plus Cyrillic companions for /ru (stacked in globals.css).
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', weight: ['600', '700', '800'] });
const body = Karla({ subsets: ['latin'], variable: '--font-body' });
const mono = Space_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '700'] });

const displayCyr = Geologica({ subsets: ['cyrillic'], variable: '--font-display-cyr', weight: ['600', '700', '800'], preload: false });
const bodyCyr = Onest({ subsets: ['cyrillic'], variable: '--font-body-cyr', preload: false });
const monoCyr = IBM_Plex_Mono({ subsets: ['cyrillic'], variable: '--font-mono-cyr', weight: ['400', '700'], preload: false });

const fontVars = [display, body, mono, displayCyr, bodyCyr, monoCyr].map((f) => f.variable).join(' ');

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang).ui;
  return {
    metadataBase: new URL(
      process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000',
    ),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: lang === 'en' ? '/' : `/${lang}`, languages: { en: '/', ru: '/ru' } },
    openGraph: {
      title: meta.title,
      description: meta.ogDescription,
      locale: lang === 'ru' ? 'ru_RU' : 'en_US',
      images: [{ url: '/images/kanagat-nfactorial.jpg', width: 960, height: 1280 }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#F7F4EC',
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { ui, profile } = getContent(lang);

  return (
    <html lang={lang} className={fontVars}>
      <body>
        <Header locale={lang} labels={ui.nav} name={profile.name} />
        {children}
        <Footer locale={lang} profile={profile} label={ui.footer.backToTop} />
        {agentEnabled && <ChatWidget labels={ui.chat} locale={lang} />}
        <Analytics />
      </body>
    </html>
  );
}
