/*
  # Restaurant Website Database Schema

  1. New Tables
    - `menu_items`
      - `id` (uuid, primary key)
      - `category` (text) - starters, main_courses, desserts, drinks
      - `name` (text)
      - `description` (text)
      - `price` (decimal)
      - `image_url` (text, optional)
      - `created_at` (timestamp)
    
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `message` (text)
      - `created_at` (timestamp)
    
    - `opening_hours`
      - `id` (uuid, primary key)
      - `day` (text)
      - `open_time` (text)
      - `close_time` (text)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access on menu_items and opening_hours
    - Add policy for public insert on contact_messages
*/

-- Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('starters', 'main_courses', 'desserts', 'drinks')),
  name text NOT NULL,
  description text NOT NULL,
  price decimal(10,2) NOT NULL,
  image_url text,
  created_at timestamptz DEFAULT now()
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create opening_hours table
CREATE TABLE IF NOT EXISTS opening_hours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day text NOT NULL,
  open_time text NOT NULL,
  close_time text NOT NULL
);

-- Enable Row Level Security
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE opening_hours ENABLE ROW LEVEL SECURITY;

-- Create policies for menu_items (public read)
CREATE POLICY "Anyone can read menu items"
  ON menu_items
  FOR SELECT
  TO public
  USING (true);

-- Create policies for contact_messages (public insert only)
CREATE POLICY "Anyone can insert contact messages"
  ON contact_messages
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create policies for opening_hours (public read)
CREATE POLICY "Anyone can read opening hours"
  ON opening_hours
  FOR SELECT
  TO public
  USING (true);

-- Insert sample menu items
INSERT INTO menu_items (category, name, description, price, image_url) VALUES
-- Starters
('starters', 'Bruschetta Trio', 'Three varieties of our signature bruschetta with fresh tomatoes, basil, and mozzarella', 12.99, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('starters', 'Calamari Fritti', 'Crispy fried squid rings served with marinara sauce and lemon', 14.99, 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('starters', 'Antipasto Platter', 'Selection of cured meats, cheeses, olives, and roasted vegetables', 18.99, 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),

-- Main Courses
('main_courses', 'Grilled Salmon', 'Atlantic salmon with herb butter, served with roasted vegetables and rice pilaf', 26.99, 'https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('main_courses', 'Ribeye Steak', 'Prime 12oz ribeye steak with garlic mashed potatoes and seasonal vegetables', 34.99, 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('main_courses', 'Pasta Carbonara', 'Traditional Roman pasta with pancetta, eggs, parmesan, and black pepper', 19.99, 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('main_courses', 'Chicken Marsala', 'Pan-seared chicken breast with mushroom marsala wine sauce', 23.99, 'https://images.pexels.com/photos/106343/pexels-photo-106343.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),

-- Desserts
('desserts', 'Tiramisu', 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone', 8.99, 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('desserts', 'Chocolate Lava Cake', 'Warm chocolate cake with molten center, served with vanilla ice cream', 9.99, 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('desserts', 'Panna Cotta', 'Silky vanilla custard with berry compote', 7.99, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),

-- Drinks
('drinks', 'House Wine Selection', 'Red, white, or rosé wine by the glass', 8.99, 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('drinks', 'Craft Beer', 'Selection of local and imported craft beers', 6.99, 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('drinks', 'Fresh Juice', 'Orange, apple, or cranberry juice', 4.99, 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'),
('drinks', 'Espresso', 'Traditional Italian espresso', 3.99, 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop');

-- Insert opening hours
INSERT INTO opening_hours (day, open_time, close_time) VALUES
('Monday', '11:00 AM', '10:00 PM'),
('Tuesday', '11:00 AM', '10:00 PM'),
('Wednesday', '11:00 AM', '10:00 PM'),
('Thursday', '11:00 AM', '10:00 PM'),
('Friday', '11:00 AM', '11:00 PM'),
('Saturday', '11:00 AM', '11:00 PM'),
('Sunday', '12:00 PM', '9:00 PM');