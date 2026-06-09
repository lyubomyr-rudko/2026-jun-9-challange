import { useEffect, useState } from "react"

export type GoogleFont = {
  family: string
  category?: string
  regularUrl?: string
}

export const fallbackFonts: GoogleFont[] = [
  "Inter",
  "Playfair Display",
  "Merriweather",
  "Lora",
  "Montserrat",
  "Poppins",
  "Roboto",
  "Source Sans 3",
  "Nunito Sans",
  "DM Sans",
].map((family) => ({ family }))

function normalizeFontUrl(url?: string) {
  return url?.replace(/^http:/, "https:")
}

export function googleFontsHref(fonts: string[]) {
  const families = Array.from(new Set(fonts)).map((font) => {
    const family = font.trim().replace(/\s+/g, "+")

    return `family=${family}:wght@400;500;600;700`
  })

  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`
}

function parseGoogleFontsResponse(text: string): GoogleFont[] {
  const json = JSON.parse(text.replace(/^\)\]\}'\n/, ""))
  const source = json.items ?? json.familyMetadataList ?? []

  return source
    .map(
      (font: {
        family?: string
        category?: string
        files?: Record<string, string>
      }) => ({
        category: font.category,
        family: font.family,
        regularUrl: normalizeFontUrl(font.files?.regular),
      })
    )
    .filter((font: GoogleFont) => Boolean(font.family))
}

export function useGoogleFonts() {
  const [fonts, setFonts] = useState<GoogleFont[]>(fallbackFonts)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_FONTS_API_KEY as
      | string
      | undefined
    const url = apiKey
      ? `https://www.googleapis.com/webfonts/v1/webfonts?sort=popularity&key=${apiKey}`
      : "https://fonts.google.com/metadata/fonts"
    let isMounted = true

    async function loadFonts() {
      try {
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error("Google Fonts request failed")
        }

        const nextFonts = parseGoogleFontsResponse(await response.text())

        if (isMounted && nextFonts.length > 0) {
          setFonts(nextFonts)
        }
      } catch {
        if (isMounted) {
          setFonts(fallbackFonts)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadFonts()

    return () => {
      isMounted = false
    }
  }, [])

  return { fonts, isLoading }
}

export function useSelectedGoogleFonts(fonts: string[]) {
  useEffect(() => {
    const linkId = "shop-theme-selected-fonts"
    let link = document.getElementById(linkId) as HTMLLinkElement | null

    if (!link) {
      link = document.createElement("link")
      link.id = linkId
      link.rel = "stylesheet"
      document.head.appendChild(link)
    }

    link.href = googleFontsHref(fonts)
  }, [fonts])
}

export function useFontFaces(fonts: GoogleFont[]) {
  useEffect(() => {
    const fontsWithFiles = fonts.filter((font) => font.regularUrl)

    if (fontsWithFiles.length === 0) {
      return
    }

    const styleId = "shop-theme-font-option-faces"
    let style = document.getElementById(styleId) as HTMLStyleElement | null

    if (!style) {
      style = document.createElement("style")
      style.id = styleId
      document.head.appendChild(style)
    }

    style.textContent = fontsWithFiles
      .map(
        (font) => `
@font-face {
  font-family: "${font.family}";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("${font.regularUrl}");
}`
      )
      .join("\n")
  }, [fonts])
}
