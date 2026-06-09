import { useMemo } from "react"

import { FeaturedProduct } from "@/components/preview/FeaturedProduct"
import { ProductGrid } from "@/components/preview/ProductGrid"
import { ShopHeader } from "@/components/preview/ShopHeader"
import { ShopHero } from "@/components/preview/ShopHero"
import { getPreviewStyle } from "@/lib/theme-config"
import type { ShopTheme } from "@/types/theme"

export function ShopPreview({ theme }: { theme: ShopTheme }) {
  const style = useMemo(() => getPreviewStyle(theme), [theme])

  return (
    <div
      className="shop-preview"
      data-menu-accent={theme.menuAccent}
      style={style}
    >
      <ShopHeader />
      <ShopHero />
      <FeaturedProduct />
      <ProductGrid />
    </div>
  )
}
