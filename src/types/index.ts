export type UserRole = 'donor' | 'receiver' | 'admin' | 'super_admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Fridge {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  status: 'operational' | 'maintenance' | 'offline';
  capacity: number;
  current_fill: number;
  admin_id: string;
  contact_phone?: string;
  description?: string;
  image_url?: string;
  opening_hours?: string;
  created_at: string;
  area: string;
}

export type FoodCategory = 
  'fruits' | 
  'vegetables' | 
  'dairy' | 
  'bakery' | 
  'ready_meals' | 
  'beverages' | 
  'pantry' | 
  'other';

export interface FoodItem {
  id: string;
  name: string;
  description?: string;
  category: FoodCategory;
  quantity: number;
  quantity_unit: string;
  expiry_date: string;
  image_url?: string;
  fridge_id: string;
  donor_id: string;
  status: 'available' | 'reserved' | 'taken' | 'expired' | 'removed';
  created_at: string;
  donor_name?: string;
}

export interface FridgeRequest {
  id: string;
  fridge_id: string;
  item_name: string;
  category: FoodCategory;
  quantity_needed: number;
  quantity_unit: string;
  created_by: string;
  status: 'active' | 'fulfilled' | 'expired';
  created_at: string;
  expiry_date: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  is_read: boolean;
  type: 'new_item' | 'item_reserved' | 'fridge_status' | 'expiry_warning' | 'request_fulfilled';
  related_id?: string;
  created_at: string;
}

export interface ChennaiArea {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}