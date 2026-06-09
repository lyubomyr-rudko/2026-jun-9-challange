import { OptionSelect } from "@/components/builder/OptionSelect"
import { radiusOptions } from "@/lib/theme-config"
import type { Radius } from "@/types/theme"

type RadiusSelectorProps = {
  value: Radius
  onChange: (value: Radius) => void
}

export function RadiusSelector({ value, onChange }: RadiusSelectorProps) {
  return (
    <OptionSelect
      label="Radius"
      onChange={onChange}
      options={radiusOptions}
      value={value}
    />
  )
}
