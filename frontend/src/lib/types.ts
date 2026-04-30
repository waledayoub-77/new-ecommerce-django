export type Category = {
  id: number;
  name: string;
  slug: string;
};

export type Product = {
  id: number;
  category: Category;
  name: string;
  description: string;
  price: string;
  stock: number;
  image: string;
  is_available: boolean;
  created_at: string;
};

export type ProductListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
};

export type CartItem = {
  id: number;
  product: number;
  product_name: string;
  product_price: string;
  quantity: number;
  subtotal: string;
};

export type Cart = {
  id: number;
  user: number;
  items: CartItem[];
  total_price: string;
};

export type OrderItem = {
  id: number;
  product: number;
  product_name: string;
  quantity: number;
  unit_price: string;
  subtotal: string;
};

export type Order = {
  id: number;
  status: "Pending" | "Paid" | "Shipped" | "Delivered";
  total_amount: string;
  created_at: string;
  items: OrderItem[];
};

export type AuthTokens = {
  access: string;
  refresh: string;
};
