import PrivacyPage from '@/components/pages/PrivacyPage';
import { privacyMetadata } from '@/app/i18n/metadata';

export const metadata = privacyMetadata('en');

export default function Privacy() {
  return <PrivacyPage locale="en" />;
}
