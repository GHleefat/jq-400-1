interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export default function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
  return (
    <label className="inline-flex items-center cursor-pointer select-none gap-2">
      {label && <span className="text-sm text-slate-600">{label}</span>}
      <span className="relative">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="block w-14 h-8 rounded-full bg-slate-300 transition-colors duration-250 peer-checked:bg-emerald-500 shadow-inner" />
        <span className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-250 peer-checked:translate-x-6 flex items-center justify-center">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-250 ${
              checked ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          />
        </span>
      </span>
    </label>
  );
}
