import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { routing } from '@/src/i18n/routing';

export default async function RootPage() {
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language') || '';

  const detectedLocale = routing.locales.find((loc) =>
    acceptLanguage.toLowerCase().startsWith(loc)
  );

  redirect(`/${detectedLocale || routing.defaultLocale}`);
}
