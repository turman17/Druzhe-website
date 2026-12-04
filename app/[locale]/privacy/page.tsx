import type { Metadata } from 'next';
import PrivacyPage from '@/components/pages/PrivacyPage';
import { privacyMetadata } from '@/app/i18n/metadata';
import type { Locale } from '@/app/i18n/locales';

type Params = Promise<{ locale: Locale }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  return privacyMetadata(locale);
}

export default async function Privacy({ params }: { params: Params }) {
  const { locale } = await params;
  return <PrivacyPage locale={locale} />;
}
