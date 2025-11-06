/*
  # Add More Food Products

  ## Overview
  Expands the food menu with additional categories and products to provide more variety.

  ## Changes
  1. Adds new food categories:
    - Desserts (ice cream, cakes, pastries)
    - Drinks (smoothies, milkshakes, sodas)
    - Sides (fries, wings, onion rings)
    - Salads (fresh and healthy options)

  2. Inserts 16+ new products across all categories

  ## Notes
  - All products use high-quality images from Pexels
  - Prices are set competitively across categories
  - All products are available by default
*/

-- Add more diverse food products
INSERT INTO products (name, description, price, image_url, category, available) VALUES
  -- Desserts
  ('Chocolate Brownie Sundae', 'Warm chocolate brownie with vanilla ice cream and hot fudge', 12.00, 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400', 'dessert', true),
  ('Strawberry Cheesecake', 'Creamy cheesecake with fresh strawberry topping', 14.00, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400', 'dessert', true),
  ('Chocolate Lava Cake', 'Molten chocolate cake with vanilla ice cream', 13.00, 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400', 'dessert', true),
  ('Vanilla Ice Cream Bowl', 'Three scoops of premium vanilla ice cream', 8.00, 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=400', 'dessert', true),
  
  -- Drinks
  ('Mango Smoothie', 'Fresh mango blended with yogurt and honey', 9.00, 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400', 'drink', true),
  ('Chocolate Milkshake', 'Thick and creamy chocolate milkshake', 8.00, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', 'drink', true),
  ('Strawberry Lemonade', 'Refreshing strawberry lemonade with fresh mint', 7.00, 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400', 'drink', true),
  ('Iced Caramel Latte', 'Cold brew coffee with caramel and cream', 10.00, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400', 'drink', true),
  
  -- Sides
  ('Crispy French Fries', 'Golden crispy fries with sea salt', 6.00, 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=400', 'side', true),
  ('Buffalo Wings', 'Spicy buffalo chicken wings with ranch', 15.00, 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400', 'side', true),
  ('Onion Rings', 'Crispy battered onion rings', 8.00, 'https://images.pexels.com/photos/5175582/pexels-photo-5175582.jpeg?auto=compress&cs=tinysrgb&w=400', 'side', true),
  ('Mozzarella Sticks', 'Breaded mozzarella with marinara sauce', 10.00, 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400', 'side', true),
  
  -- Salads
  ('Caesar Salad', 'Romaine lettuce with parmesan and Caesar dressing', 12.00, 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400', 'salad', true),
  ('Greek Salad', 'Fresh vegetables with feta cheese and olives', 13.00, 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400', 'salad', true),
  ('Grilled Chicken Salad', 'Mixed greens with grilled chicken breast', 16.00, 'https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg?auto=compress&cs=tinysrgb&w=400', 'salad', true),
  
  -- More burgers and sandwiches
  ('BBQ Bacon Burger', 'Burger with BBQ sauce, bacon, and cheddar', 26.00, 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=400', 'burger', true),
  ('Mushroom Swiss Burger', 'Beef patty with sautéed mushrooms and Swiss cheese', 25.00, 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=400', 'burger', true),
  ('Crispy Chicken Sandwich', 'Fried chicken with coleslaw and pickles', 18.00, 'https://images.pexels.com/photos/6896379/pexels-photo-6896379.jpeg?auto=compress&cs=tinysrgb&w=400', 'burger', true)
ON CONFLICT DO NOTHING;