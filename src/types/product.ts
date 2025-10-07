export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = "All" | "Smartphones" | "Laptops" | "Tablets" | "Accessories" | "Audio";
export type SortOption = "default" | "price-asc" | "price-desc";
