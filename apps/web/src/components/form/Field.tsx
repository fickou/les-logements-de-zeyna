import { useId } from 'react';

type Props = {
  name: string;
  label: string;
  error?: string;
  type?: 'text' | 'tel' | 'email' | 'number' | 'password' | 'area';
  autoComplete?: string;
  placeholder?: string;
};

export function Field({ name, label, error, type = 'text', autoComplete, placeholder }: Props) {
  const id = useId();
  const shared = {
    id,
    name,
    autoComplete,
    placeholder,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-erreur` : undefined,
    className: `w-full rounded-md border bg-white px-3 py-2.5 text-[13px] ${
      error ? 'border-error' : 'border-field'
    }`,
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold">
        {label}
      </label>
      {type === 'area' ? <textarea {...shared} rows={4} /> : <input {...shared} type={type} />}
      {error && (
        <p id={`${id}-erreur`} className="text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
