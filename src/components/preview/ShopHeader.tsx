import { ShoppingBag } from "lucide-react"

export function ShopHeader() {
  return (
    <header className="shop-preview__header">
      <a className="shop-preview__logo" href="#shop-preview">
        <span>NF</span>
        North & Finch
      </a>
      <nav aria-label="Store navigation" className="shop-preview__nav">
        <a className="is-active" href="#new">
          New
        </a>
        <a href="#home">Home</a>
        <a href="#wear">Wear</a>
        <a href="#journal">Journal</a>
      </nav>
      <button aria-label="Cart with two items" className="shop-preview__cart">
        <ShoppingBag />
        <span>2</span>
      </button>
    </header>
  )
}
