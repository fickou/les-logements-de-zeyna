import { contactDetails } from '../../contactDetails';
import { ContactForm } from './ContactForm';

export function ContactPage() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div>
        <p className="text-xs font-semibold text-neutral">CONTACT</p>
        <h1 className="mt-3 font-serif text-3xl lg:text-[42px]">Une question ? Écrivez-nous.</h1>
        <p className="mt-3 text-[13px] text-ink-muted">
          Étudiants ou bailleurs, l’équipe Zeyna vous répond.
        </p>
        <dl className="mt-6 space-y-4">
          {contactDetails.map(([name, value]) => (
            <div key={name}>
              <dt className="text-xs font-semibold uppercase text-ink-muted">{name}</dt>
              <dd className="mt-1 text-[13px]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
