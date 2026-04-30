import { getSupabaseBrowserClient } from "./client";
import type { Product, Category, CartItem, Order } from "@/lib/types";

const supabase = getSupabaseBrowserClient();

// ============ AUTHENTICATION ============

export async function signUpWithEmail(email: string, password: string, username: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error("Sign up error:", error);
    throw error;
  }
}

export async function signInWithEmail(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error("Sign in error:", error);
    throw error;
  }
}

export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error("Sign out error:", error);
    throw error;
  }
}

export async function getCurrentUser() {
  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}

export async function getCurrentSession() {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  } catch (error) {
    console.error("Get session error:", error);
    return null;
  }
}

// ============ PRODUCTS ============

export async function fetchProducts(params: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: number | null;
  orderBy?: string;
} = {}) {
  try {
    const { page = 1, limit = 10, search, categoryId, orderBy = "created_at" } = params;
    const offset = (page - 1) * limit;

    let query = supabase.from("products").select("*", { count: "exact" });

    if (categoryId) {
      query = query.eq("category_id", categoryId);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const { data: products, count, error } = await query
      .order(orderBy, { ascending: !orderBy.startsWith("-") })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return {
      results: products || [],
      count: count || 0,
      next: offset + limit < (count || 0) ? page + 1 : null,
      previous: page > 1 ? page - 1 : null,
    };
  } catch (error) {
    console.error("Fetch products error:", error);
    throw error;
  }
}

export async function fetchProduct(productId: string | number) {
  try {
    const { data: product, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", productId)
      .single();

    if (error) throw error;
    return product;
  } catch (error) {
    console.error("Fetch product error:", error);
    throw error;
  }
}

export async function fetchCategories() {
  try {
    const { data: categories, error } = await supabase.from("categories").select("*");

    if (error) throw error;
    return categories || [];
  } catch (error) {
    console.error("Fetch categories error:", error);
    throw error;
  }
}

// ============ CART ============

export async function fetchCart(userId: string) {
  try {
    const { data: cartItems, error } = await supabase
      .from("cart_items")
      .select("*, product:products(*)")
      .eq("user_id", userId);

    if (error) throw error;

    const total = (cartItems || []).reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);

    return {
      id: userId,
      user_id: userId,
      items: cartItems || [],
      total,
    };
  } catch (error) {
    console.error("Fetch cart error:", error);
    throw error;
  }
}

export async function addToCart(userId: string, productId: number, quantity: number) {
  try {
    // Check if item already exists
    const { data: existingItem } = await supabase
      .from("cart_items")
      .select("*")
      .eq("user_id", userId)
      .eq("product_id", productId)
      .single();

    if (existingItem) {
      // Update quantity
      const { data: updated, error } = await supabase
        .from("cart_items")
        .update({ quantity: existingItem.quantity + quantity })
        .eq("id", existingItem.id)
        .select()
        .single();

      if (error) throw error;
      return updated;
    } else {
      // Create new cart item
      const { data: newItem, error } = await supabase
        .from("cart_items")
        .insert([{ user_id: userId, product_id: productId, quantity }])
        .select()
        .single();

      if (error) throw error;
      return newItem;
    }
  } catch (error) {
    console.error("Add to cart error:", error);
    throw error;
  }
}

export async function removeFromCart(cartItemId: number) {
  try {
    const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error("Remove from cart error:", error);
    throw error;
  }
}

export async function updateCartItemQuantity(cartItemId: number, quantity: number) {
  try {
    const { data: updated, error } = await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("id", cartItemId)
      .select()
      .single();

    if (error) throw error;
    return updated;
  } catch (error) {
    console.error("Update cart item error:", error);
    throw error;
  }
}

export async function clearCart(userId: string) {
  try {
    const { error } = await supabase.from("cart_items").delete().eq("user_id", userId);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error("Clear cart error:", error);
    throw error;
  }
}

// ============ ORDERS ============

export async function createOrder(userId: string, items: CartItem[], total: number, shippingAddress: any) {
  try {
    const { data: order, error } = await supabase
      .from("orders")
      .insert([
        {
          user_id: userId,
          total,
          status: "pending",
          shipping_address: shippingAddress,
          items: items.map((item) => ({ product_id: item.product_id, quantity: item.quantity })),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    // Clear cart after order
    await clearCart(userId);

    return order;
  } catch (error) {
    console.error("Create order error:", error);
    throw error;
  }
}

export async function fetchOrders(userId: string) {
  try {
    const { data: orders, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return orders || [];
  } catch (error) {
    console.error("Fetch orders error:", error);
    throw error;
  }
}

export async function fetchOrder(orderId: string) {
  try {
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error) throw error;
    return order;
  } catch (error) {
    console.error("Fetch order error:", error);
    throw error;
  }
}
