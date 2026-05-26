import { useState, useEffect } from 'react';
import { FoodItem, FoodCategory } from '../types';
import supabase from '../lib/supabase';
import { v4 as uuidv4 } from 'uuid';

export const useFoodItems = (fridgeId?: string, category?: FoodCategory, status: string = 'available') => {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFoodItems = async () => {
      setLoading(true);
      try {
        let query = supabase
          .from('food_items')
          .select('*')
          .order('created_at', { ascending: false });

        if (fridgeId) {
          query = query.eq('fridge_id', fridgeId);
        }
        
        if (category) {
          query = query.eq('category', category);
        }
        
        if (status) {
          query = query.eq('status', status);
        }

        const { data, error: fetchError } = await query;
        
        if (fetchError) throw fetchError;
        setFoodItems(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();

    const subscription = supabase
      .channel('food_items_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'food_items',
          filter: fridgeId ? `fridge_id=eq.${fridgeId}` : undefined
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setFoodItems(prev => [payload.new as FoodItem, ...prev]);
          } else if (payload.eventType === 'DELETE') {
            setFoodItems(prev => prev.filter(item => item.id !== payload.old.id));
          } else if (payload.eventType === 'UPDATE') {
            setFoodItems(prev => 
              prev.map(item => 
                item.id === payload.new.id ? payload.new as FoodItem : item
              )
            );
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [fridgeId, category, status]);

  return { foodItems, loading, error };
};

export const addFoodItem = async (item: Omit<FoodItem, 'id' | 'created_at'>) => {
  try {
    // Generate a new UUID for the item
    const newItem = {
      ...item,
      id: uuidv4(),
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('food_items')
      .insert([newItem])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'An unknown error occurred' 
    };
  }
};

export const updateFoodItemStatus = async (id: string, status: FoodItem['status']) => {
  try {
    const { error } = await supabase
      .from('food_items')
      .update({ status })
      .eq('id', id);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'An unknown error occurred' 
    };
  }
};