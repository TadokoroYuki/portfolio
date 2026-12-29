import type { Section } from '@/app/i18n/types';

export default function SectionTitle({ id, title }: { id: Section; title: string }) {
  return (
    <h2 id={id + '-title'} className="section-title">
      <span>{title}</span>
    </h2>
  );
}
