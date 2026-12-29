import { contactEmail, profile } from '@/app/data/evidence';
import type { Dictionary } from '@/app/i18n';
import SectionTitle from './SectionTitle';
import CopyEmail from './CopyEmail';
import { Arrow, GitHubIcon, MailIcon } from './Icons';

export default function ContactSection({
  title,
  dict,
}: {
  title: string;
  dict: Dictionary['contact'];
}) {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="wrap">
        <SectionTitle id="contact" title={title} />
        <div className="contact-content">
          <p>{dict.text}</p>
          <div className="contact-links">
            <div className="email-line">
              <a href={'mailto:' + contactEmail} aria-label={`${dict.send} · ${contactEmail}`}>
                <MailIcon className="size-5" />
                {contactEmail}
                <Arrow direction="external" />
              </a>
              <CopyEmail
                email={contactEmail}
                labels={{ copy: dict.copy, copied: dict.copied, copyError: dict.copyError }}
              />
            </div>
            <a href={profile}>
              <GitHubIcon className="size-5" />
              @TadokoroYuki
              <Arrow direction="external" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
