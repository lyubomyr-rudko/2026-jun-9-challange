import { ArrowRight, Sparkles } from "lucide-react"

export function ShopHero() {
  return (
    <section className="shop-preview__hero">
      <div>
        <p className="shop-preview__eyebrow">
          <Sparkles />
          Spring edit
        </p>
        <h1>Made for quiet weekends and bright errands.</h1>
        <p>
          Natural textures, useful silhouettes, and durable pieces curated for
          an easy everyday shop experience.
        </p>
        <div className="shop-preview__actions">
          <a className="shop-preview__primary-link" href="#collection">
            Shop collection
            <ArrowRight />
          </a>
          <a className="shop-preview__secondary-link" href="#story">
            Read the story
          </a>
        </div>
      </div>
      <img
        alt="Neutral home goods and apparel arranged on a table"
        src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1100&q=80"
      />
    </section>
  )
}
