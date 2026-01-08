import { Movie } from '@/types/movie';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const STORAGE_KEY = '@movie_watchlist';

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  // Load data on app start
  useEffect(() => {
    const loadWatchlist = async () => {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) setWatchlist(JSON.parse(saved));
    };
    loadWatchlist();
  }, []);

  const addToWatchlist = async (movie: Movie) => {
    const updated = [...watchlist, movie];
    setWatchlist(updated); // Optimistic UI
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return { watchlist, addToWatchlist };
};