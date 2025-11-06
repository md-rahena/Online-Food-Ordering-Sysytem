/*
  # Food Delivery Database Schema

  ## Overview
  Creates the database schema for a food delivery application with products, cart items, and orders.

  ## Tables Created

  ### 1. products
  Stores all available food items in the catalog
  - `id` (uuid, primary key) - Unique identifier for each product
  - `name` (text) - Product name (e.g., "Chicken Burger")
  - `description` (text) - Optional product description
  - `price` (numeric) - Product price in dollars
  - `image_url` (text) - URL to product image
  - `category` (text) - Product category (e.g., "burger", "pizza")
  - `available` (boolean) - Whether product is currently available
  - `created_at` (timestamptz) - When product was added

  ### 2. cart_items
  Stores items in user shopping carts
  - `id` (uuid, primary key) - Unique identifier for cart item
  - `user_id` (uuid) - Reference to authenticated user
  - `product_id` (uuid) - Reference to product
  - `quantity` (integer) - Number of items
  - `created_at` (timestamptz) - When item was added to cart

  ### 3. orders
  Stores completed orders
  - `id` (uuid, primary key) - Unique order identifier
  - `user_id` (uuid) - Reference to user who placed order
  - `total` (numeric) - Total order amount
  - `status` (text) - Order status (pending, confirmed, delivered)
  - `delivery_address` (text) - Delivery address
  - `created_at` (timestamptz) - When order was placed

  ### 4. order_items
  Stores individual items within orders
  - `id` (uuid, primary key) - Unique identifier
  - `order_id` (uuid) - Reference to order
  - `product_id` (uuid) - Reference to product
  - `quantity` (integer) - Number of items
  - `price` (numeric) - Price at time of order

  ## Security
  - RLS enabled on all tables
  - Public read access for products (anonymous users can browse)
  - Authenticated users can manage their own cart items
  - Authenticated users can view their own orders
  - Order creation restricted to authenticated users
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  price numeric(10, 2) NOT NULL,
  image_url text NOT NULL,
  category text NOT NULL,
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  total numeric(10, 2) NOT NULL,
  status text DEFAULT 'pending',
  delivery_address text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id),
  quantity integer NOT NULL,
  price numeric(10, 2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Products policies (public read access)
CREATE POLICY "Anyone can view available products"
  ON products FOR SELECT
  TO public
  USING (available = true);

CREATE POLICY "Authenticated users can view all products"
  ON products FOR SELECT
  TO authenticated
  USING (true);

-- Cart items policies
CREATE POLICY "Users can view own cart items"
  ON cart_items FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cart items"
  ON cart_items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cart items"
  ON cart_items FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own cart items"
  ON cart_items FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Orders policies
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Order items policies
CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items for own orders"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Insert sample products
INSERT INTO products (name, description, price, image_url, category) VALUES
  ('Chicken Burger', 'Crispy chicken patty with fresh lettuce and mayo', 24.00, 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400', 'burger'),
  ('Vegetarian Pizza', 'Fresh vegetables with mozzarella cheese', 115.00, 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=400', 'pizza'),
  ('Double Cheese Margherita', 'Classic margherita with double cheese', 110.00, 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400', 'pizza'),
  ('Maxican Green Wave', 'Spicy mexican style pizza with jalapenos', 110.00, 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=400', 'pizza'),
  ('Cheese Burger', 'Beef patty with melted cheese', 24.00, 'https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=400', 'burger'),
  ('Royal Cheese Burger', 'Premium burger with special sauce', 24.00, 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400', 'burger'),
  ('Seafood Pizza', 'Loaded with shrimp and seafood toppings', 115.00, 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=400', 'pizza'),
  ('Thin Cheese Pizza', 'Thin crust with four cheese blend', 110.00, 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400', 'pizza')
ON CONFLICT DO NOTHING;