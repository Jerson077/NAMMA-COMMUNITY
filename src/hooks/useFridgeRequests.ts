import { useState, useEffect } from 'react';
import { FridgeRequest } from '../types';
import { mockFridgeRequests } from '../lib/mockData';
import supabase from '../lib/supabase';

export const useFridgeRequests = (fridgeId?: string, status: FridgeRequest['status'] = 'active') => {
  const [requests, setRequests] = useState<FridgeRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      try {
        // In a real app with Supabase, this would be:
        // let query = supabase.from('fridge_requests').select('*');
        // if (fridgeId) {
        //   query = query.eq('fridge_id', fridgeId);
        // }
        // if (status) {
        //   query = query.eq('status', status);
        // }
        // const { data, error } = await query;
        // if (error) throw error;
        // setRequests(data);

        // For demo purposes:
        setTimeout(() => {
          let filteredRequests = [...mockFridgeRequests];
          
          if (fridgeId) {
            filteredRequests = filteredRequests.filter(req => req.fridge_id === fridgeId);
          }
          
          if (status) {
            filteredRequests = filteredRequests.filter(req => req.status === status);
          }
          
          setRequests(filteredRequests);
          setLoading(false);
        }, 500); // Simulate network delay
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchRequests();
  }, [fridgeId, status]);

  return { requests, loading, error };
};

export const addFridgeRequest = async (request: Omit<FridgeRequest, 'id' | 'created_at'>) => {
  try {
    // In a real app with Supabase, this would be:
    // const { data, error } = await supabase.from('fridge_requests').insert([request]).select();
    // if (error) throw error;
    // return { success: true, data };

    // For demo purposes:
    const newRequest: FridgeRequest = {
      ...request,
      id: `req-${mockFridgeRequests.length + 1}`,
      created_at: new Date().toISOString()
    };
    
    // Simulate a network delay and a successful response
    return new Promise<{ success: boolean, data: FridgeRequest }>((resolve) => {
      setTimeout(() => {
        resolve({ success: true, data: newRequest });
      }, 500);
    });
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
  }
};

export const updateFridgeRequestStatus = async (id: string, status: FridgeRequest['status']) => {
  try {
    // In a real app with Supabase, this would be:
    // const { data, error } = await supabase.from('fridge_requests').update({ status }).eq('id', id).select();
    // if (error) throw error;
    // return { success: true, data };

    // For demo purposes:
    // Simulate a network delay and a successful response
    return new Promise<{ success: boolean }>((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
  }
};