import type { Locale } from '@/app/i18n';

const formatters = {
  ja: new Intl.DateTimeFormat('ja-JP', { dateStyle: 'medium', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }),
};

export default function CalendarDate({ date, locale }: { date: string; locale: Locale }) {
  return <time dateTime={date}>{formatters[locale].format(new Date(date))}</time>;
}
