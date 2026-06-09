import { Heart, Star } from "lucide-react"

import type { Product } from "@/components/preview/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="shop-preview__product">
      <div className="shop-preview__product-media">
        <img alt={product.name} src={product.image} />
        <button aria-label={`Save ${product.name}`} type="button">
          <Heart />
        </button>
      </div>
      <div className="shop-preview__product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.tag}</p>
        </div>
        <strong>{product.price}</strong>
      </div>
      <div className="shop-preview__rating" aria-label="Rated five stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} />
        ))}
      </div>
    </article>
  )
}
