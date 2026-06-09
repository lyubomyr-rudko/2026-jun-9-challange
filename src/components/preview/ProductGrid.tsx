import { ProductCard } from "@/components/preview/ProductCard"
import { products } from "@/components/preview/products"

export function ProductGrid() {
  return (
    <section className="shop-preview__products" aria-labelledby="products-title">
      <div className="shop-preview__section-header">
        <div>
          <p className="shop-preview__eyebrow">Popular right now</p>
          <h2 id="products-title">Featured products</h2>
        </div>
        <a href="#all-products">View all</a>
      </div>

      <div className="shop-preview__grid">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  )
}
