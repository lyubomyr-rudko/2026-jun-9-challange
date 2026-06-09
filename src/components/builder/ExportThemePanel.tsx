import { useMemo, useState } from "react"
import { Check, Code2, Copy, Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { ShopTheme } from "@/types/theme"

type ShopCssVariables = Partial<Record<`--shop-${string}`, string>>
type CopiedFormat = "css" | "json" | null

function formatCssVariables(cssVariables: ShopCssVariables) {
  const rows = Object.entries(cssVariables)
    .filter((entry): entry is [string, string] => typeof entry[1] === "string")
    .map(([key, value]) => `  ${key}: ${value};`)

  return [":root {", ...rows, "}"].join("\n")
}

function formatThemeJson(theme: ShopTheme) {
  return JSON.stringify(theme, null, 2)
}

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand("copy")
  document.body.removeChild(textarea)
}

export function ExportThemePanel({
  cssVariables,
  theme,
}: {
  cssVariables: ShopCssVariables
  theme: ShopTheme
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [copiedFormat, setCopiedFormat] = useState<CopiedFormat>(null)
  const cssExport = useMemo(
    () => formatCssVariables(cssVariables),
    [cssVariables]
  )
  const jsonExport = useMemo(() => formatThemeJson(theme), [theme])
  const preview = useMemo(
    () => cssExport.split("\n").slice(0, 7).join("\n"),
    [cssExport]
  )

  async function handleCopy(format: Exclude<CopiedFormat, null>) {
    await copyText(format === "css" ? cssExport : jsonExport)
    setCopiedFormat(format)
    window.setTimeout(() => setCopiedFormat(null), 1600)
  }

  return (
    <div className="export-panel">
      <Button
        aria-expanded={isOpen}
        className="theme-builder__export"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <Download />
        Export theme
      </Button>

      {isOpen ? (
        <div className="export-panel__body">
          <div>
            <p className="export-panel__eyebrow">Design tokens</p>
            <pre className="export-panel__preview">
              <code>{preview}</code>
            </pre>
          </div>

          <div className="export-panel__actions">
            <Button
              onClick={() => handleCopy("css")}
              size="sm"
              type="button"
              variant="outline"
            >
              {copiedFormat === "css" ? <Check /> : <Copy />}
              {copiedFormat === "css" ? "Copied CSS" : "Copy CSS"}
            </Button>
            <Button
              onClick={() => handleCopy("json")}
              size="sm"
              type="button"
              variant="outline"
            >
              {copiedFormat === "json" ? <Check /> : <Code2 />}
              {copiedFormat === "json" ? "Copied JSON" : "Copy JSON"}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
