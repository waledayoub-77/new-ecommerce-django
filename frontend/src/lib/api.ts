import type {
  AuthTokens,
  Cart,
  CartItem,
  Order,
  Product,
  ProductListResponse,
} from "@/lib/types";

const API_BASE = "/api/backend/api";
const BACKEND_BASE = "http://127.0.0.1:8000";

type RequestOptions = {
  method?: string;
  token?: string;
  body?: unknown;
};

async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", token, body } = options;

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const errorData = await response.json();
      message = errorData.detail || JSON.stringify(errorData);
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export function getImageUrl(imagePath: string): string {
  if (!imagePath) return "/placeholder.png";
  if (imagePath.startsWith("http")) return imagePath;
  return `${BACKEND_BASE}${imagePath}`;
}

export async function fetchProducts(params: {
  page?: number;
  search?: string;
  ordering?: string;
  categoryId?: number | null;
}): Promise<ProductListResponse> {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.search) query.set("search", params.search);
  if (params.ordering) query.set("ordering", params.ordering);
  if (params.categoryId) query.set("category", String(params.categoryId));

  const suffix = query.toString() ? `?${query.toString()}` : "";
  return apiRequest<ProductListResponse>(`/products${suffix}`);
}

export async function fetchProduct(productId: string | number): Promise<Product> {
  return apiRequest<Product>(`/products/${productId}`);
}

export async function registerUser(payload: {
  username: string;
  email: string;
  password: string;
}) {
  return apiRequest<{ id: number; username: string; email: string }>("/auth/register/", {
    method: "POST",
    body: payload,
  });
}

export async function loginUser(payload: {
  username: string;
  password: string;
}): Promise<AuthTokens> {
  return apiRequest<AuthTokens>("/auth/login/", {
    method: "POST",
    body: payload,
  });
}

export async function fetchCart(token: string): Promise<Cart> {
  return apiRequest<Cart>("/cart/", { token });
}

export async function addToCart(token: string, productId: number, quantity: number): Promise<CartItem> {
  return apiRequest<CartItem>("/cart/items/", {
    method: "POST",
    token,
    body: { product: productId, quantity },
  });
}

export async function updateCartItem(token: string, itemId: number, quantity: number): Promise<CartItem> {
  return apiRequest<CartItem>(`/cart/items/${itemId}/`, {
    method: "PATCH",
    token,
    body: { quantity },
  });
}

export async function removeCartItem(token: string, itemId: number): Promise<{ detail: string }> {
  return apiRequest<{ detail: string }>(`/cart/items/${itemId}/remove/`, {
    method: "DELETE",
    token,
  });
}

export async function checkout(token: string): Promise<Order> {
  return apiRequest<Order>("/orders/checkout/", {
    method: "POST",
    token,
  });
}

export async function fetchOrders(token: string): Promise<Order[]> {
  return apiRequest<Order[]>("/orders/", { token });
}

export async function fetchOrderDetail(token: string, orderId: number): Promise<Order> {
  return apiRequest<Order>(`/orders/${orderId}/`, { token });
}
