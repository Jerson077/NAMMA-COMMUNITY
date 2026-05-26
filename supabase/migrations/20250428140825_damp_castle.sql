/*
  # Create food_items table with policies

  1. New Tables
    - `food_items` - Store food items available in fridges
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text, optional)
      - `category` (text, enum)
      - `quantity` (integer)
      - `quantity_unit` (text)
      - `expiry_date` (date)
      - `image_url` (text, optional)
      - `fridge_id` (uuid, foreign key)
      - `donor_id` (uuid, foreign key)
      - `status` (text, enum)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS
    - Add policies for viewing and managing food items
*/

DO $$ 
BEGIN
  -- Create the food_items table if it doesn't exist
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'food_items') THEN
    CREATE TABLE food_items (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name text NOT NULL,
      description text,
      category text NOT NULL CHECK (category IN ('fruits', 'vegetables', 'dairy', 'bakery', 'ready_meals', 'beverages', 'pantry', 'other')),
      quantity integer NOT NULL DEFAULT 1,
      quantity_unit text NOT NULL DEFAULT 'pcs',
      expiry_date date NOT NULL,
      image_url text,
      fridge_id uuid NOT NULL REFERENCES fridges(id) ON DELETE CASCADE,
      donor_id uuid NOT NULL REFERENCES users(id),
      status text NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'taken', 'expired', 'removed')),
      created_at timestamptz DEFAULT now()
    );

    -- Create indexes for performance
    CREATE INDEX idx_food_items_expiry ON food_items(expiry_date);
    CREATE INDEX idx_food_items_fridge ON food_items(fridge_id);
    CREATE INDEX idx_food_items_status ON food_items(status);

    -- Enable Row Level Security
    ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;

    -- Create policies for access control
    CREATE POLICY "Anyone can view food items" 
      ON food_items
      FOR SELECT
      TO authenticated
      USING (true);

    CREATE POLICY "Donors can insert their own food items" 
      ON food_items
      FOR INSERT
      TO authenticated
      WITH CHECK (auth.uid() = donor_id);

    CREATE POLICY "Donors can update their own food items" 
      ON food_items
      FOR UPDATE
      TO authenticated
      USING (auth.uid() = donor_id);
  END IF;
END $$;