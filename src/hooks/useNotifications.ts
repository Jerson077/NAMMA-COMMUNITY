import { useState, useEffect } from 'react';
import { Notification } from '../types';
import { mockNotifications } from '../lib/mockData';
import supabase from '../lib/supabase';

export const useNotifications = (userId?: string) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      try {
        // In a real app with Supabase, this would be:
        // let query = supabase.from('notifications').select('*');
        // if (userId) {
        //   query = query.eq('user_id', userId);
        // }
        // query = query.order('created_at', { ascending: false });
        // const { data, error } = await query;
        // if (error) throw error;
        // setNotifications(data);
        // setUnreadCount(data.filter(n => !n.is_read).length);

        // For demo purposes:
        setTimeout(() => {
          let filteredNotifications = [...mockNotifications];
          
          if (userId) {
            filteredNotifications = filteredNotifications.filter(notif => notif.user_id === userId);
          }
          
          // Sort by date (newest first)
          filteredNotifications.sort((a, b) => 
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
          
          setNotifications(filteredNotifications);
          setUnreadCount(filteredNotifications.filter(n => !n.is_read).length);
          setLoading(false);
        }, 500); // Simulate network delay
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [userId]);

  const markAsRead = async (id: string) => {
    try {
      // In a real app with Supabase, this would be:
      // const { error } = await supabase.from('notifications').update({ is_read: true }).eq('id', id);
      // if (error) throw error;
      
      // Update local state
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === id ? { ...notif, is_read: true } : notif
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
    }
  };

  const markAllAsRead = async () => {
    try {
      // In a real app with Supabase, this would be:
      // const { error } = await supabase.from('notifications').update({ is_read: true }).eq('user_id', userId);
      // if (error) throw error;
      
      // Update local state
      setNotifications(prev => 
        prev.map(notif => ({ ...notif, is_read: true }))
      );
      setUnreadCount(0);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
    }
  };

  return { notifications, unreadCount, loading, error, markAsRead, markAllAsRead };
};