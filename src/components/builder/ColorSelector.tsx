import type { ThemeOption } from "@/lib/theme-config"

type ColorSelectorProps<T extends string> = {
  label: string
  options: ThemeOption<T>[]
  value: T
  getColor: (value: T) => string
  onChange: (value: T) => void
}

export function ColorSelector<T extends string>({
  label,
  options,
  value,
  getColor,
  onChange,
}: ColorSelectorProps<T>) {
  return (
    <div className="theme-field">
      <span>{label}</span>
      <div className="swatch-list">
        {options.map((option) => (
          <button
            aria-pressed={option.value === value}
            className="swatch-button"
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            <span style={{ backgroundColor: getColor(option.value) }} />
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
