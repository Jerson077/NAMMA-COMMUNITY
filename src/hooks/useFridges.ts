import { useState, useEffect } from 'react';
import { Fridge } from '../types';
import { mockFridges } from '../lib/mockData';
import supabase from '../lib/supabase';

export const useFridges = (area?: string) => {
  const [fridges, setFridges] = useState<Fridge[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFridges = async () => {
      setLoading(true);
      try {
        // In a real app with Supabase, this would be:
        // let query = supabase.from('fridges').select('*');
        // if (area) {
        //   query = query.eq('area', area);
        // }
        // const { data, error } = await query;
        // if (error) throw error;
        // setFridges(data);

        // For demo purposes:
        setTimeout(() => {
          const filteredFridges = area 
            ? mockFridges.filter(fridge => fridge.area.toLowerCase() === area.toLowerCase())
            : mockFridges;
          setFridges(filteredFridges);
          setLoading(false);
        }, 500); // Simulate network delay
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchFridges();
  }, [area]);

  return { fridges, loading, error };
};

export const useFridge = (id: string) => {
  const [fridge, setFridge] = useState<Fridge | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFridge = async () => {
      setLoading(true);
      try {
        // In a real app with Supabase, this would be:
        // const { data, error } = await supabase.from('fridges').select('*').eq('id', id).single();
        // if (error) throw error;
        // setFridge(data);

        // For demo purposes:
        setTimeout(() => {
          const foundFridge = mockFridges.find(fridge => fridge.id === id);
          if (foundFridge) {
            setFridge(foundFridge);
          } else {
            setError('Fridge not found');
          }
          setLoading(false);
        }, 500); // Simulate network delay
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    if (id) {
      fetchFridge();
    }
  }, [id]);

  return { fridge, loading, error };
};

export const useNearbyFridges = (lat: number, lng: number, radius: number = 5) => {
  const [fridges, setFridges] = useState<Fridge[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNearbyFridges = async () => {
      setLoading(true);
      try {
        // In a real app with Supabase, this would involve a spatial query
        // For demo purposes:
        setTimeout(() => {
          const nearbyFridges = mockFridges.filter(fridge => {
            const latDiff = fridge.latitude - lat;
            const lngDiff = fridge.longitude - lng;
            // Rough approximation: 0.01 degrees is about 1.11 km
            const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111;
            return distance <= radius;
          });
          setFridges(nearbyFridges);
          setLoading(false);
        }, 500); // Simulate network delay
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    if (lat && lng) {
      fetchNearbyFridges();
    }
  }, [lat, lng, radius]);

  return { fridges, loading, error };
};