import { PageHeading } from '../../components/PageHeading';
import { contactDetails } from '../../contactDetails';
import { ContactForm } from './ContactForm';

export function ContactPage() {
  return (
    <>
      <PageHeading
        eyebrow="CONTACT"
        title="Une question ? Écrivez-nous."
        intro="Étudiants ou bailleurs, l’équipe Zeyna vous répond."
      />
      <div className="mt-6 grid items-start gap-6 lg:mt-12 lg:grid-cols-[380px_1fr] lg:gap-12">
        <dl className="space-y-6">
          {contactDetails.map(([name, value]) => (
            <div key={name}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {name}
              </dt>
              <dd className="mt-1.5 text-sm lg:text-base">{value}</dd>
            </div>
          ))}
        </dl>
        <ContactForm />
      </div>
    </>
  );
}
