export function FeaturedProduct() {
  return (
    <section className="shop-preview__featured" aria-labelledby="featured-title">
      <img
        alt="Minimal ceramic mug beside folded textiles"
        src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80"
      />
      <div>
        <p className="shop-preview__eyebrow">Featured product</p>
        <h2 id="featured-title">Everyday Ceramic Set</h2>
        <p>
          A stackable stoneware set with a softly glazed finish, built for
          coffee rituals, desk lunches, and slow Sunday breakfasts.
        </p>
        <div className="shop-preview__meta">
          <span>$68</span>
          <span>4 pieces</span>
          <span>Matte glaze</span>
        </div>
        <button className="shop-preview__button" type="button">
          Add to cart
        </button>
      </div>
    </section>
  )
}
