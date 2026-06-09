import { useEffect, useMemo, useState } from "react"

import { ExportThemePanel } from "@/components/builder/ExportThemePanel"
import { ShuffleButton } from "@/components/builder/ShuffleButton"
import { ThemeControls } from "@/components/builder/ThemeControls"
import { ShopPreview } from "@/components/preview/ShopPreview"
import {
  baseColorOptions,
  defaultTheme,
  getPreviewStyle,
  menuAccentOptions,
  menuColorOptions,
  radiusOptions,
  themeColorOptions,
} from "@/lib/theme-config"
import {
  fallbackFonts,
  useFontFaces,
  useGoogleFonts,
  useSelectedGoogleFonts,
  type GoogleFont,
} from "@/lib/fonts"
import { parseThemeFromUrl, updateThemeUrl } from "@/lib/theme-url"
import { cn } from "@/lib/utils"
import type { ShopTheme } from "@/types/theme"

function chooseRandom<T>(items: readonly T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

function chooseRandomFont(fonts: GoogleFont[], exclude?: string) {
  const candidates = fonts.length > 1 && exclude
    ? fonts.filter((font) => font.family !== exclude)
    : fonts

  return chooseRandom(candidates.length > 0 ? candidates : fallbackFonts).family
}

export function ShopThemeBuilder() {
  const { fonts, isLoading } = useGoogleFonts()
  const [theme, setTheme] = useState<ShopTheme>(() => {
    if (typeof window === "undefined") {
      return defaultTheme
    }

    return {
      ...defaultTheme,
      ...parseThemeFromUrl(window.location.search),
    }
  })
  const selectedFonts = useMemo(
    () => [theme.headingFont, theme.bodyFont],
    [theme.bodyFont, theme.headingFont]
  )
  const previewStyle = useMemo(() => getPreviewStyle(theme), [theme])

  useSelectedGoogleFonts(selectedFonts)
  useFontFaces(fonts)

  useEffect(() => {
    updateThemeUrl(theme)
  }, [theme])

  function updateTheme<Key extends keyof ShopTheme>(
    key: Key,
    value: ShopTheme[Key]
  ) {
    setTheme((current) => ({ ...current, [key]: value }))
  }

  function shuffleTheme() {
    const headingFont = chooseRandomFont(fonts)
    const bodyFont = chooseRandomFont(fonts, headingFont)

    setTheme({
      baseColor: chooseRandom(baseColorOptions).value,
      themeColor: chooseRandom(themeColorOptions).value,
      headingFont,
      bodyFont,
      radius: chooseRandom(radiusOptions).value,
      menuColor: chooseRandom(menuColorOptions).value,
      menuAccent: chooseRandom(menuAccentOptions).value,
    })
  }

  return (
    <section className="theme-builder">
      <aside className="theme-builder__panel">
        <header className="theme-builder__header">
          <div>
            <p>Shop Theme Builder</p>
            <h1>Live storefront preview</h1>
          </div>
          <ShuffleButton onShuffle={shuffleTheme} />
        </header>

        <ThemeControls
          fonts={fonts}
          isLoadingFonts={isLoading}
          onThemeChange={updateTheme}
          theme={theme}
        />

        <footer className="theme-builder__footer">
          <ExportThemePanel cssVariables={previewStyle} theme={theme} />
        </footer>
      </aside>

      <div
        className={cn("theme-builder__preview", `is-${theme.baseColor}`)}
        style={previewStyle}
      >
        <ShopPreview theme={theme} />
      </div>
    </section>
  )
}
