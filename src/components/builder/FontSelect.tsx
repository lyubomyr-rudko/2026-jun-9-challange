import type { GoogleFont } from "@/lib/fonts"

type FontSelectProps = {
  fonts: GoogleFont[]
  isLoading: boolean
  label: string
  value: string
  onChange: (value: string) => void
}

export function FontSelect({
  fonts,
  isLoading,
  label,
  value,
  onChange,
}: FontSelectProps) {
  return (
    <label className="theme-field">
      <span>{label}</span>
      <select
        style={{ fontFamily: `"${value}", sans-serif` }}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {fonts.map((font) => (
          <option
            key={font.family}
            style={{ fontFamily: `"${font.family}", sans-serif` }}
            value={font.family}
          >
            {font.family}
          </option>
        ))}
      </select>
      <small>{isLoading ? "Loading Google Fonts..." : `${fonts.length} fonts`}</small>
    </label>
  )
}
