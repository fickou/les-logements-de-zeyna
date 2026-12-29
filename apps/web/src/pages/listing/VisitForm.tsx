import { type FormEvent, useId, useState } from 'react';
import { useNavigate } from 'react-router';
import { useRequestVisit, type VisitErrors, validateVisit } from '../../features/visits/visit';

const fields = [
  { name: 'nomContact', label: 'Nom', type: 'text', autoComplete: 'name', hint: 'Votre nom' },
  { name: 'telephoneContact', label: 'Téléphone', type: 'tel', autoComplete: 'tel', hint: 'Votre numéro' },
  { name: 'emailContact', label: 'E-mail (facultatif)', type: 'email', autoComplete: 'email', hint: 'Votre adresse e-mail' },
  { name: 'message', label: 'Message (facultatif)', type: 'area', autoComplete: 'off', hint: 'Votre message' },
] as const;

export function VisitForm({ annonceId, titre }: { annonceId: string; titre: string }) {
  const id = useId();
  const navigate = useNavigate();
  const request = useRequestVisit();
  const [errors, setErrors] = useState<VisitErrors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.isPending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const message = value('message');
    const input = {
      annonceId,
      nomContact: value('nomContact'),
      telephoneContact: value('telephoneContact'),
      ...(value('emailContact') ? { emailContact: value('emailContact') } : {}),
      ...(message ? { message } : {}),
    };

    const found = validateVisit(input);
    setErrors(found);
    const first = fields.find((field) => found[field.name]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    request.mutate(input, {
      onSuccess: (result) =>
        navigate('/visite/envoyee', {
          state: { reference: result.referenceDemande, titre, message },
        }),
    });
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-labelledby={`${id}-titre`}
      className="flex flex-col gap-3"
    >
      <h2 id={`${id}-titre`} className="text-base font-semibold">
        Demander une visite
      </h2>
      {fields.map((field) => {
        const error = errors[field.name];
        const shared = {
          id: `${id}-${field.name}`,
          name: field.name,
          autoComplete: field.autoComplete,
          placeholder: field.hint,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? `${id}-${field.name}-erreur` : undefined,
          className: `w-full rounded-md border bg-white px-3 py-2.5 text-[13px] ${
            error ? 'border-error' : 'border-field'
          }`,
        };
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <label htmlFor={shared.id} className="text-xs font-semibold">
              {field.label}
            </label>
            {field.type === 'area' ? (
              <textarea {...shared} rows={4} />
            ) : (
              <input {...shared} type={field.type} />
            )}
            {error && (
              <p id={`${shared.id}-erreur`} className="text-xs text-error">
                {error}
              </p>
            )}
          </div>
        );
      })}
      {request.isError && (
        <p role="alert" className="rounded-md bg-error-bg p-3 text-xs text-error">
          {request.error.message}
        </p>
      )}
      <button
        type="submit"
        disabled={request.isPending}
        className="min-h-[46px] rounded-md bg-brand text-[13px] font-semibold text-white disabled:opacity-60 md:w-[250px]"
      >
        {request.isPending ? 'Envoi en cours…' : request.isError ? 'Réessayer' : 'Envoyer ma demande'}
      </button>
      <p className="text-xs text-ink-muted">Indiquez vos coordonnées pour être recontacté.</p>
    </form>
  );
}
