import { ColorSelector } from "@/components/builder/ColorSelector"
import { FontSelect } from "@/components/builder/FontSelect"
import { OptionSelect } from "@/components/builder/OptionSelect"
import { RadiusSelector } from "@/components/builder/RadiusSelector"
import type { GoogleFont } from "@/lib/fonts"
import {
  baseColorOptions,
  baseColors,
  menuAccentOptions,
  menuColorOptions,
  themeColorOptions,
  themeColors,
} from "@/lib/theme-config"
import type { ShopTheme } from "@/types/theme"

type ThemeControlsProps = {
  fonts: GoogleFont[]
  isLoadingFonts: boolean
  theme: ShopTheme
  onThemeChange: <Key extends keyof ShopTheme>(
    key: Key,
    value: ShopTheme[Key]
  ) => void
}

export function ThemeControls({
  fonts,
  isLoadingFonts,
  theme,
  onThemeChange,
}: ThemeControlsProps) {
  return (
    <form
      className="theme-builder__controls"
      onSubmit={(event) => event.preventDefault()}
    >
      <ColorSelector
        getColor={(value) => baseColors[value].surfaceAlt}
        label="Base color"
        onChange={(value) => onThemeChange("baseColor", value)}
        options={baseColorOptions}
        value={theme.baseColor}
      />

      <ColorSelector
        getColor={(value) => themeColors[value].accent}
        label="Theme color"
        onChange={(value) => onThemeChange("themeColor", value)}
        options={themeColorOptions}
        value={theme.themeColor}
      />

      <FontSelect
        fonts={fonts}
        isLoading={isLoadingFonts}
        label="Heading font"
        onChange={(value) => onThemeChange("headingFont", value)}
        value={theme.headingFont}
      />

      <FontSelect
        fonts={fonts}
        isLoading={isLoadingFonts}
        label="Body font"
        onChange={(value) => onThemeChange("bodyFont", value)}
        value={theme.bodyFont}
      />

      <RadiusSelector
        onChange={(value) => onThemeChange("radius", value)}
        value={theme.radius}
      />

      <OptionSelect
        label="Menu color"
        onChange={(value) => onThemeChange("menuColor", value)}
        options={menuColorOptions}
        value={theme.menuColor}
      />

      <OptionSelect
        label="Menu accent"
        onChange={(value) => onThemeChange("menuAccent", value)}
        options={menuAccentOptions}
        value={theme.menuAccent}
      />
    </form>
  )
}
