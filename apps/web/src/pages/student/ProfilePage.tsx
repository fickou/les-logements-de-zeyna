import { type FormEvent, useState } from 'react';
import { Link } from 'react-router';
import { Failure } from '../../components/Failure';
import { SubmitArea } from '../../components/form/SubmitArea';
import { useProfile, useUpdateProfile } from '../../features/student/profile';
import { focusFirstError, isPhone, phoneError, readForm } from '../../lib/validation';

type Errors = { prenom?: string; nom?: string; telephonePrincipal?: string };

const input = 'w-full rounded-md border border-field bg-white px-4 py-3 text-[13px]';

export function ProfilePage() {
  const { data, isPending, refetch } = useProfile();
  const update = useUpdateProfile();
  const [errors, setErrors] = useState<Errors>({});

  if (isPending) return <p role="status">Chargement du profil…</p>;
  if (!data) return <Failure message="Votre profil n’a pas pu être chargé." retry={refetch} />;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (update.isPending) return;
    const form = event.currentTarget;
    const value = readForm(form);
    const body = {
      prenom: value('prenom'),
      nom: value('nom'),
      telephonePrincipal: value('telephonePrincipal'),
    };
    const found: Errors = {};
    if (!body.prenom || body.prenom.length > 100) found.prenom = 'Veuillez saisir votre prénom.';
    if (!body.nom || body.nom.length > 100) found.nom = 'Veuillez saisir votre nom.';
    if (!isPhone(body.telephonePrincipal)) found.telephonePrincipal = phoneError;
    setErrors(found);
    if (!focusFirstError(form, found)) update.mutate(body);
  }

  const editable = [
    ['prenom', 'Prénom', data.prenom],
    ['nom', 'Nom', data.nom],
    ['telephonePrincipal', 'Téléphone', data.telephonePrincipal],
  ] as const;
  const fixed = [
    ['Adresse e-mail', data.emailContact],
    ['Identifiant de connexion', data.identifiantConnexion],
  ] as const;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-3xl lg:text-[42px]">Profil</h1>
      <form
        noValidate
        onSubmit={submit}
        className="mt-4 flex flex-col gap-3 rounded-lg border border-line bg-subtle p-5"
      >
        {editable.map(([name, label, value]) => (
          <label key={name} className="flex flex-col gap-1 text-xs font-semibold">
            {label}
            <input name={name} defaultValue={value ?? ''} className={input} />
            {errors[name] && <span className="text-error">{errors[name]}</span>}
          </label>
        ))}
        {fixed.map(([label, value]) => (
          <label key={label} className="flex flex-col gap-1 text-xs font-semibold">
            {label}
            <input value={value ?? ''} readOnly className={`${input} bg-neutral-bg`} />
          </label>
        ))}
        {update.isSuccess && (
          <p role="status" className="text-xs text-success">
            Informations enregistrées.
          </p>
        )}
        <SubmitArea label="Enregistrer" pending={update.isPending} failure={update.error?.message} />
      </form>
      <ul className="mt-4 space-y-2 text-[13px] font-semibold underline">
        <li>
          <Link to="/mot-de-passe-oublie">Changer mon mot de passe</Link>
        </li>
        <li>
          <Link to="/mon-espace/rattachement">Retrouver des demandes faites sans compte</Link>
        </li>
        <li>
          <Link to="/proposer-un-logement">Proposer mon logement (devenir bailleur)</Link>
        </li>
      </ul>
    </div>
  );
}
