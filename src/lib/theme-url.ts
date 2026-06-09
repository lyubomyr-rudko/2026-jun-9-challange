import {
  baseColorValues,
  menuAccentValues,
  menuColorValues,
  radiusValues,
  themeColorValues,
  type BaseColor,
  type MenuAccent,
  type MenuColor,
  type Radius,
  type ShopTheme,
  type ThemeColor,
} from "@/types/theme"

const themeParamKeys = [
  "base",
  "theme",
  "heading",
  "body",
  "radius",
  "menu",
  "accent",
] as const

function isOneOf<const Values extends readonly string[]>(
  values: Values,
  value: string | null
): value is Values[number] {
  return value !== null && values.includes(value)
}

function parseFontValue(value: string | null) {
  const font = value?.trim()

  if (!font || font.length > 80) {
    return undefined
  }

  return font
}

export function parseThemeFromUrl(search: string): Partial<ShopTheme> {
  try {
    const params = new URLSearchParams(search)
    const parsed: Partial<ShopTheme> = {}
    const base = params.get("base")
    const theme = params.get("theme")
    const radius = params.get("radius")
    const menu = params.get("menu")
    const accent = params.get("accent")
    const headingFont = parseFontValue(params.get("heading"))
    const bodyFont = parseFontValue(params.get("body"))

    if (isOneOf(baseColorValues, base)) {
      parsed.baseColor = base as BaseColor
    }

    if (isOneOf(themeColorValues, theme)) {
      parsed.themeColor = theme as ThemeColor
    }

    if (headingFont) {
      parsed.headingFont = headingFont
    }

    if (bodyFont) {
      parsed.bodyFont = bodyFont
    }

    if (isOneOf(radiusValues, radius)) {
      parsed.radius = radius as Radius
    }

    if (isOneOf(menuColorValues, menu)) {
      parsed.menuColor = menu as MenuColor
    }

    if (isOneOf(menuAccentValues, accent)) {
      parsed.menuAccent = accent as MenuAccent
    }

    return parsed
  } catch {
    return {}
  }
}

export function serializeThemeToUrl(theme: ShopTheme) {
  const params = new URLSearchParams()

  params.set("base", theme.baseColor)
  params.set("theme", theme.themeColor)
  params.set("heading", theme.headingFont)
  params.set("body", theme.bodyFont)
  params.set("radius", theme.radius)
  params.set("menu", theme.menuColor)
  params.set("accent", theme.menuAccent)

  return params.toString()
}

export function updateThemeUrl(theme: ShopTheme) {
  if (typeof window === "undefined") {
    return
  }

  const params = new URLSearchParams(window.location.search)

  themeParamKeys.forEach((key) => params.delete(key))

  const themeParams = new URLSearchParams(serializeThemeToUrl(theme))
  themeParams.forEach((value, key) => params.set(key, value))

  const search = params.toString()
  const nextUrl = `${window.location.pathname}${search ? `?${search}` : ""}${
    window.location.hash
  }`

  window.history.replaceState(null, "", nextUrl)
}
