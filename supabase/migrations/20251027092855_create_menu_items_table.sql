/*
  # Create Menu Items Table for Skinnychefs Catering

  1. New Tables
    - `menu_items`
      - `id` (uuid, primary key) - Unique identifier for each menu item
      - `name` (text) - Name of the platter/dish
      - `description` (text) - Detailed description of the item
      - `price` (numeric) - Price of the item
      - `image_url` (text) - URL to the platter image
      - `category` (text) - Category (e.g., 'appetizer', 'main', 'dessert')
      - `available` (boolean) - Whether the item is currently available
      - `created_at` (timestamptz) - When the item was created
      - `updated_at` (timestamptz) - When the item was last updated

  2. Security
    - Enable RLS on `menu_items` table
    - Add policy for public read access (anyone can view menu items)
    - Restrict write access to authenticated users only
*/

CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  image_url text NOT NULL,
  category text NOT NULL DEFAULT 'main',
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view menu items"
  ON menu_items
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert menu items"
  ON menu_items
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update menu items"
  ON menu_items
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete menu items"
  ON menu_items
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample menu items
INSERT INTO menu_items (name, description, price, image_url, category) VALUES
('Classic Platter', 'A delightful selection of our signature dishes including grilled chicken, roasted vegetables, and seasoned rice', 299.00, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800', 'main'),
('Seafood Feast', 'Fresh prawns, grilled fish, and calamari served with lemon butter sauce and garden salad', 499.00, 'https://images.pexels.com/photos/1854900/pexels-photo-1854900.jpeg?auto=compress&cs=tinysrgb&w=800', 'main'),
('Vegetarian Delight', 'A colorful array of grilled vegetables, chickpea curry, and aromatic basmati rice', 249.00, 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800', 'main'),
('BBQ Meat Platter', 'Tender beef ribs, lamb chops, and chicken skewers with BBQ sauce and coleslaw', 549.00, 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=800', 'main'),
('Party Pack', 'Perfect for groups! Includes appetizers, mains, and desserts for 10-12 people', 1999.00, 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800', 'catering'),
('Dessert Platter', 'Assorted mini desserts including chocolate brownies, cheesecake bites, and fruit tarts', 199.00, 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=800', 'dessert');