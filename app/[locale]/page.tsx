import { notFound } from 'next/navigation';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import SkillsSection from '@/app/components/SkillsSection';
import ProjectsSection from '@/app/components/ProjectsSection';
import ContactSection from '@/app/components/ContactSection';
import { getDictionary, isLocale } from '@/app/i18n';
import { pageMetadata, profileSchema } from '@/app/seo';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale);
}

export default async function Home({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileSchema(locale)).replace(/</g, '\\u003c'),
        }}
      />
      <HeroSection dict={dict.hero} locale={locale} />
      <ProjectsSection title={dict.headings.projects} dict={dict.work} locale={locale} />
      <AboutSection
        title={dict.headings.about}
        dict={dict.about}
        locale={locale}
        work={dict.work}
      />
      <SkillsSection
        locale={locale}
        title={dict.headings.skills}
        dict={dict.skills}
        work={dict.work}
      />
      <ContactSection title={dict.headings.contact} dict={dict.contact} />
    </>
  );
}
