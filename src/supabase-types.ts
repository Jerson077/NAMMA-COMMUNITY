export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          role: string
          phone: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          role: string
          phone?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: string
          phone?: string | null
          avatar_url?: string | null
          created_at?: string
        }
      }
      fridges: {
        Row: {
          id: string
          name: string
          address: string
          latitude: number
          longitude: number
          area: string
          status: string
          capacity: number
          current_fill: number
          admin_id: string | null
          contact_phone: string | null
          description: string | null
          image_url: string | null
          opening_hours: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          address: string
          latitude: number
          longitude: number
          area: string
          status?: string
          capacity?: number
          current_fill?: number
          admin_id?: string | null
          contact_phone?: string | null
          description?: string | null
          image_url?: string | null
          opening_hours?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          address?: string
          latitude?: number
          longitude?: number
          area?: string
          status?: string
          capacity?: number
          current_fill?: number
          admin_id?: string | null
          contact_phone?: string | null
          description?: string | null
          image_url?: string | null
          opening_hours?: string | null
          created_at?: string
        }
      }
      food_items: {
        Row: {
          id: string
          name: string
          description: string | null
          category: string
          quantity: number
          quantity_unit: string
          expiry_date: string
          image_url: string | null
          fridge_id: string
          donor_id: string
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          category: string
          quantity?: number
          quantity_unit?: string
          expiry_date: string
          image_url?: string | null
          fridge_id: string
          donor_id: string
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          category?: string
          quantity?: number
          quantity_unit?: string
          expiry_date?: string
          image_url?: string | null
          fridge_id?: string
          donor_id?: string
          status?: string
          created_at?: string
        }
      }
      fridge_requests: {
        Row: {
          id: string
          fridge_id: string
          item_name: string
          category: string
          quantity_needed: number
          quantity_unit: string
          created_by: string
          status: string
          expiry_date: string
          created_at: string
        }
        Insert: {
          id?: string
          fridge_id: string
          item_name: string
          category: string
          quantity_needed?: number
          quantity_unit?: string
          created_by: string
          status?: string
          expiry_date: string
          created_at?: string
        }
        Update: {
          id?: string
          fridge_id?: string
          item_name?: string
          category?: string
          quantity_needed?: number
          quantity_unit?: string
          created_by?: string
          status?: string
          expiry_date?: string
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          is_read: boolean
          type: string
          related_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          is_read?: boolean
          type: string
          related_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          message?: string
          is_read?: boolean
          type?: string
          related_id?: string | null
          created_at?: string
        }
      }
    }
    Views: {}
    Functions: {}
  }
}