# Supabase Setup Guide

This guide will help you complete the Supabase setup for both authentication and data storage.

## Step 1: Run the SQL Schema

1. Go to your Supabase Project Dashboard: https://app.supabase.com
2. Navigate to the **SQL Editor** section
3. Click **New Query**
4. Copy the entire content of `supabase-schema.sql` (in the frontend folder)
5. Paste it into the SQL editor
6. Click **Run**

This will create:
- `categories` table
- `products` table
- `cart_items` table
- `orders` table
- `user_profiles` table
- Row Level Security (RLS) policies for data protection

## Step 2: Add Sample Data (Optional)

You can add sample products and categories using the Supabase dashboard:

### Add Categories

In the SQL Editor, run:
```sql
INSERT INTO categories (name, description) VALUES
  ('Electronics', 'Electronic devices and gadgets'),
  ('Clothing', 'Fashion and apparel'),
  ('Books', 'Books and educational materials');
```

### Add Products

In the SQL Editor, run:
```sql
INSERT INTO products (name, description, price, category_id, stock, image) VALUES
  ('iPhone 15', 'Latest Apple smartphone', 999.99, 1, 50, '/placeholder.png'),
  ('MacBook Pro', 'Professional laptop', 1999.99, 1, 30, '/placeholder.png'),
  ('T-Shirt', 'Cotton comfort t-shirt', 29.99, 2, 100, '/placeholder.png'),
  ('Programming Book', 'Learn web development', 49.99, 3, 25, '/placeholder.png');
```

## Step 3: Authentication Setup

1. Go to **Authentication** section in Supabase
2. Go to **Providers**
3. Make sure **Email** provider is enabled (it should be by default)
4. Go to **Email Templates** and verify the default templates are set

## Step 4: Verify Environment Variables

The frontend already has the correct environment variables in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xwapfierqywtapidghcw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_HDXbTTGst8FVX3M6nUEIxg_dhVRrIxw
```

## Step 5: Test the Setup

1. Make sure the frontend dev server is running: `npm run dev`
2. Go to http://localhost:3000
3. The home page should display products from Supabase
4. Test registration at `/auth/register`
5. Test login at `/auth/login`
6. Add products to cart (requires login)

## Step 6: Update Product Images (Optional)

If you want to add real product images:

1. In the Supabase dashboard, go to **Storage**
2. Create a new bucket called `products`
3. Upload your product images
4. Update the product records with the image paths

Example: For an image in the `products` bucket named `iphone-15.jpg`, use:
```
https://xwapfierqywtapidghcw.supabase.co/storage/v1/object/public/products/iphone-15.jpg
```

## Troubleshooting

### Products not showing:
- Check that the products table has data: Go to Supabase dashboard → Table Editor → Select `products`
- Check browser console for errors (F12 → Console)
- Verify the Supabase URL and key in `.env.local`

### Authentication errors:
- Make sure the Email provider is enabled in Supabase
- Check that users are created in the **Authentication** → **Users** section
- Verify RLS policies are correctly set up

### Cart or Order issues:
- Make sure you're logged in first
- Check that RLS policies are allowing you to create/read your own data
- Verify the user_id in the database matches the authenticated user

## API Functions Available

The following functions are now available from `@/lib/supabase/supabase-service`:

### Authentication
- `signUpWithEmail(email, password, username)` - Register new user
- `signInWithEmail(email, password)` - Login user
- `signOut()` - Logout user
- `getCurrentUser()` - Get current authenticated user
- `getCurrentSession()` - Get current session

### Products
- `fetchProducts(params)` - Get products with pagination, search, filtering
- `fetchProduct(productId)` - Get single product
- `fetchCategories()` - Get all categories

### Cart
- `fetchCart(userId)` - Get user's cart items
- `addToCart(userId, productId, quantity)` - Add item to cart
- `removeFromCart(cartItemId)` - Remove item from cart
- `updateCartItemQuantity(cartItemId, quantity)` - Update item quantity
- `clearCart(userId)` - Clear entire cart

### Orders
- `createOrder(userId, items, total, shippingAddress)` - Create new order
- `fetchOrders(userId)` - Get user's orders
- `fetchOrder(orderId)` - Get single order details

## Next Steps

After completing the setup:
1. Update product pages to fetch from Supabase
2. Implement cart functionality with Supabase
3. Implement checkout and orders
4. Set up order email notifications
5. Add image upload functionality for admin users
