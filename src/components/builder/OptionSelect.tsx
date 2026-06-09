import type { ThemeOption } from "@/lib/theme-config"

type OptionSelectProps<T extends string> = {
  label: string
  options: ThemeOption<T>[]
  value: T
  onChange: (value: T) => void
}

export function OptionSelect<T extends string>({
  label,
  options,
  value,
  onChange,
}: OptionSelectProps<T>) {
  return (
    <label className="theme-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
