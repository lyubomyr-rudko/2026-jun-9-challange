export const baseColorValues = ["neutral", "slate", "gray", "zinc", "stone"] as const
export const themeColorValues = ["amber", "blue", "cyan", "rose"] as const
export const radiusValues = ["none", "small", "medium", "large"] as const
export const menuColorValues = ["light", "dark", "base", "theme"] as const
export const menuAccentValues = ["underline", "pill", "border", "text"] as const

export type BaseColor = (typeof baseColorValues)[number]
export type ThemeColor = (typeof themeColorValues)[number]
export type Radius = (typeof radiusValues)[number]
export type MenuColor = (typeof menuColorValues)[number]
export type MenuAccent = (typeof menuAccentValues)[number]

export type ShopTheme = {
  baseColor: BaseColor
  themeColor: ThemeColor
  headingFont: string
  bodyFont: string
  radius: Radius
  menuColor: MenuColor
  menuAccent: MenuAccent
}
