/*
  # Initial Database Schema for Community Fridge Tracker

  1. New Tables
    - `users` - Store user information including roles (donor, receiver, admin)
    - `fridges` - Store information about community fridges
    - `food_items` - Store food items available in fridges
    - `fridge_requests` - Store requests for specific food items
    - `notifications` - Store user notifications
  
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create users table to store user information
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  role text NOT NULL CHECK (role IN ('donor', 'receiver', 'admin', 'super_admin')),
  phone text,
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

-- Create fridges table to store community fridge information
CREATE TABLE IF NOT EXISTS fridges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  address text NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  area text NOT NULL,
  status text NOT NULL DEFAULT 'operational' CHECK (status IN ('operational', 'maintenance', 'offline')),
  capacity integer NOT NULL DEFAULT 20,
  current_fill integer NOT NULL DEFAULT 0,
  admin_id uuid REFERENCES users(id),
  contact_phone text,
  description text,
  image_url text,
  opening_hours text DEFAULT '24 hours',
  created_at timestamptz DEFAULT now()
);

-- Create food_items table to store information about food items in fridges
CREATE TABLE IF NOT EXISTS food_items (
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

-- Create fridge_requests table to store requests for specific food items
CREATE TABLE IF NOT EXISTS fridge_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fridge_id uuid NOT NULL REFERENCES fridges(id) ON DELETE CASCADE,
  item_name text NOT NULL,
  category text NOT NULL CHECK (category IN ('fruits', 'vegetables', 'dairy', 'bakery', 'ready_meals', 'beverages', 'pantry', 'other')),
  quantity_needed integer NOT NULL DEFAULT 1,
  quantity_unit text NOT NULL DEFAULT 'pcs',
  created_by uuid NOT NULL REFERENCES users(id),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'fulfilled', 'expired')),
  expiry_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create notifications table to store user notifications
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  type text NOT NULL CHECK (type IN ('new_item', 'item_reserved', 'fridge_status', 'expiry_warning', 'request_fulfilled')),
  related_id uuid,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE fridges ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE fridge_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for users table
CREATE POLICY "Users can view their own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Create RLS policies for fridges table
CREATE POLICY "Anyone can view fridges"
  ON fridges
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can update their own fridges"
  ON fridges
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = admin_id);

-- Create RLS policies for food_items table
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

-- Create RLS policies for fridge_requests table
CREATE POLICY "Anyone can view fridge requests"
  ON fridge_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can create fridge requests"
  ON fridge_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own fridge requests"
  ON fridge_requests
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by);

-- Create RLS policies for notifications table
CREATE POLICY "Users can only view their own notifications"
  ON notifications
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
  ON notifications
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_fridges_location ON fridges (latitude, longitude);
CREATE INDEX idx_fridges_status ON fridges (status);
CREATE INDEX idx_food_items_fridge ON food_items (fridge_id);
CREATE INDEX idx_food_items_status ON food_items (status);
CREATE INDEX idx_food_items_expiry ON food_items (expiry_date);
CREATE INDEX idx_fridge_requests_fridge ON fridge_requests (fridge_id);
CREATE INDEX idx_fridge_requests_status ON fridge_requests (status);
CREATE INDEX idx_notifications_user ON notifications (user_id);
CREATE INDEX idx_notifications_is_read ON notifications (user_id, is_read);