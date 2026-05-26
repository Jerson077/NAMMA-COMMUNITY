/*
  # Add donor_name column to food_items table

  1. Changes
    - Add `donor_name` column to `food_items` table
      - Optional text field to store the name of the donor
      - Can be null for anonymous donations

  2. Notes
    - Safe migration that only adds a new column
    - No data loss or table recreation
*/

DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'food_items' 
    AND column_name = 'donor_name'
  ) THEN
    ALTER TABLE food_items 
    ADD COLUMN donor_name text;
  END IF;
END $$;