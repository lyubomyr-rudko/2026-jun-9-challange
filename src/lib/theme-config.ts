import type { CSSProperties } from "react"

import type {
  BaseColor,
  MenuAccent,
  MenuColor,
  Radius,
  ShopTheme,
  ThemeColor,
} from "@/types/theme"

export type ThemeOption<T extends string> = {
  label: string
  value: T
}

export type PreviewStyle = CSSProperties & Record<`--shop-${string}`, string>

export const defaultTheme: ShopTheme = {
  baseColor: "zinc",
  themeColor: "blue",
  headingFont: "Playfair Display",
  bodyFont: "Inter",
  radius: "medium",
  menuColor: "light",
  menuAccent: "pill",
}

export const baseColors: Record<
  BaseColor,
  {
    label: string
    bg: string
    surface: string
    surfaceAlt: string
    text: string
    muted: string
    border: string
  }
> = {
  neutral: {
    label: "Neutral",
    bg: "#fafafa",
    surface: "#ffffff",
    surfaceAlt: "#f5f5f5",
    text: "#171717",
    muted: "#737373",
    border: "#e5e5e5",
  },
  slate: {
    label: "Slate",
    bg: "#f1f5f9",
    surface: "#f8fafc",
    surfaceAlt: "#e2e8f0",
    text: "#0f172a",
    muted: "#64748b",
    border: "#cbd5e1",
  },
  gray: {
    label: "Gray",
    bg: "#f3f4f6",
    surface: "#f9fafb",
    surfaceAlt: "#e5e7eb",
    text: "#111827",
    muted: "#6b7280",
    border: "#d1d5db",
  },
  zinc: {
    label: "Zinc",
    bg: "#f4f4f5",
    surface: "#fafafa",
    surfaceAlt: "#e4e4e7",
    text: "#18181b",
    muted: "#71717a",
    border: "#d4d4d8",
  },
  stone: {
    label: "Stone",
    bg: "#f5f5f4",
    surface: "#fafaf9",
    surfaceAlt: "#e7e5e4",
    text: "#1c1917",
    muted: "#78716c",
    border: "#d6d3d1",
  },
}

export const themeColors: Record<
  ThemeColor,
  {
    label: string
    accent: string
    accentHover: string
    accentSoft: string
    accentText: string
  }
> = {
  amber: {
    label: "Amber",
    accent: "#d97706",
    accentHover: "#b45309",
    accentSoft: "#fffbeb",
    accentText: "#451a03",
  },
  blue: {
    label: "Blue",
    accent: "#2563eb",
    accentHover: "#1d4ed8",
    accentSoft: "#eff6ff",
    accentText: "#172554",
  },
  cyan: {
    label: "Cyan",
    accent: "#0891b2",
    accentHover: "#0e7490",
    accentSoft: "#ecfeff",
    accentText: "#164e63",
  },
  rose: {
    label: "Rose",
    accent: "#e11d48",
    accentHover: "#be123c",
    accentSoft: "#fff1f2",
    accentText: "#4c0519",
  },
}

export const radiusOptions: ThemeOption<Radius>[] = [
  { label: "None", value: "none" },
  { label: "Small", value: "small" },
  { label: "Medium", value: "medium" },
  { label: "Large", value: "large" },
]

export const baseColorOptions = Object.entries(baseColors).map(([value, color]) => ({
  label: color.label,
  value: value as BaseColor,
}))

export const themeColorOptions = Object.entries(themeColors).map(
  ([value, color]) => ({
    label: color.label,
    value: value as ThemeColor,
  })
)

export const menuColorOptions: ThemeOption<MenuColor>[] = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "Base", value: "base" },
  { label: "Theme", value: "theme" },
]

export const menuAccentOptions: ThemeOption<MenuAccent>[] = [
  { label: "Underline", value: "underline" },
  { label: "Pill", value: "pill" },
  { label: "Border", value: "border" },
  { label: "Text", value: "text" },
]

export function getPreviewStyle(theme: ShopTheme): PreviewStyle {
  const base = baseColors[theme.baseColor]
  const color = themeColors[theme.themeColor]
  const radius = {
    none: "0px",
    small: "6px",
    medium: "14px",
    large: "24px",
  }[theme.radius]
  const menuTheme = {
    light: {
      bg: base.surface,
      text: base.text,
      border: base.border,
    },
    dark: {
      bg: base.text,
      text: base.surface,
      border: base.text,
    },
    base: {
      bg: base.surfaceAlt,
      text: base.text,
      border: base.border,
    },
    theme: {
      bg: color.accentSoft,
      text: color.accentText,
      border: color.accent,
    },
  }[theme.menuColor]

  return {
    "--shop-bg": base.bg,
    "--shop-surface": base.surface,
    "--shop-surface-alt": base.surfaceAlt,
    "--shop-text": base.text,
    "--shop-muted": base.muted,
    "--shop-border": base.border,
    "--shop-accent": color.accent,
    "--shop-accent-hover": color.accentHover,
    "--shop-accent-soft": color.accentSoft,
    "--shop-accent-text": color.accentText,
    "--shop-radius": radius,
    "--shop-radius-sm": theme.radius === "none" ? "0px" : `calc(${radius} * 0.65)`,
    "--shop-heading-font": `"${theme.headingFont}", sans-serif`,
    "--shop-body-font": `"${theme.bodyFont}", sans-serif`,
    "--shop-menu-bg": menuTheme.bg,
    "--shop-menu-text": menuTheme.text,
    "--shop-menu-border": menuTheme.border,
  }
}
