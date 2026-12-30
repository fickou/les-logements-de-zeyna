import { useId } from 'react';

type Props = {
  name: string;
  label: string;
  error?: string;
  type?: 'text' | 'tel' | 'email' | 'number' | 'password' | 'date' | 'area';
  autoComplete?: string;
  placeholder?: string;
  rows?: number;
};

export function Field({ name, label, error, type = 'text', autoComplete, placeholder, rows = 4 }: Props) {
  const id = useId();
  const shared = {
    id,
    name,
    autoComplete,
    placeholder,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-erreur` : undefined,
    className: `w-full rounded-md border bg-white px-4 py-3 text-[13px] placeholder:text-ink-muted ${
      error ? 'border-error' : 'border-field'
    }`,
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold">
        {label}
      </label>
      {type === 'area' ? <textarea {...shared} rows={rows} /> : <input {...shared} type={type} />}
      {error && (
        <p id={`${id}-erreur`} className="text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
