export type Product = {
  name: string
  price: string
  tag: string
  image: string
}

export const products: Product[] = [
  {
    name: "Cloud Knit Hoodie",
    price: "$88",
    tag: "New arrival",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=760&q=80",
  },
  {
    name: "Stoneware Pour-Over",
    price: "$46",
    tag: "Handmade",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=760&q=80",
  },
  {
    name: "Weekender Tote",
    price: "$124",
    tag: "Best seller",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=760&q=80",
  },
  {
    name: "Studio Desk Lamp",
    price: "$96",
    tag: "Limited",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=760&q=80",
  },
]
