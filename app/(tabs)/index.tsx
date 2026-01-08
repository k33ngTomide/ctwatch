import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, TextInput, ActivityIndicator, Text, Button } from 'react-native';
import tw from 'twrnc';
import { MovieCard } from '../../components/MovieCard';
import { fetchMovies } from '../../services/api';
import { Movie } from '@/types/movie';

// Import Theme helpers
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { getWatchlist } from '@/services/storage';
import { useFocusEffect } from 'expo-router';
import Toast from 'react-native-root-toast';
import { notify } from '@/services/notification';
import { Ionicons } from '@expo/vector-icons';

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const isDarkTheme = colorScheme === 'dark';
  const [query, setQuery] = useState('Marvel');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const searchMovies = async (text: string) => {
    if (!text) return;
    
    setQuery(text); 
    
    setLoading(true);
    setPage(1);
    setHasMore(true);
    
    try {
      const results = await fetchMovies(text, 1);
      setMovies(results || []);
      if (results?.length < 10) setHasMore(false);
    } catch (err) {
      console.error("Search Error:", err);
      notify('Error fetching movies.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Load More Function
  const loadMore = async () => {
    if (loadingMore || !hasMore || movies.length === 0) return;

    setLoadingMore(true);
    const nextPage = page + 1;
    
    try {
      const newResults = await fetchMovies(query, nextPage);
      if (newResults && newResults.length > 0) {
        setMovies(prev => [...prev, ...newResults]); // Append results
        setPage(nextPage);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Pagination error", err);
    } finally {
      setLoadingMore(false);
    }
  };

  // Ensure hearts stay synced
  useFocusEffect(
    useCallback(() => {
      getWatchlist().then(setWatchlist);
    }, [])
  );

  useEffect(() => {
    searchMovies(query);
  }, []);

  return (
    <View style={[
      tw`flex-1 p-4`, 
      { backgroundColor: theme.background } // Dynamic theme background
    ]}>
      <TextInput 
        style={[
          tw`p-4 rounded-xl mb-4 border`,
          { 
            backgroundColor: isDarkTheme ? '#18181b' : '#f4f4f5', // zinc-900 or zinc-100
            color: theme.text,
            borderColor: isDarkTheme ? '#27272a' : '#e4e4e7' // zinc-800 or zinc-200
          }
        ]}
        placeholder="Search CTWatch Movies..."
        placeholderTextColor={isDarkTheme ? '#71717a' : '#a1a1aa'}
        onSubmitEditing={(e) => searchMovies(e.nativeEvent.text)}
        defaultValue={query}
        returnKeyType="search"
      />
      
      {loading ? (
        <ActivityIndicator size="large" color="#E50914" style={tw`mt-10`} />
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item, index) => `${item.imdbID}-${index}`} // Avoid duplicate keys
          numColumns={2}
          columnWrapperStyle={tw`justify-between px-2 gap-2`}
          onEndReached={loadMore} // Trigger loadMore
          onEndReachedThreshold={0.5} // Trigger when halfway through the last item
          ListFooterComponent={() => (
            loadingMore ? (
              <View style={tw`py-4`}>
                <ActivityIndicator color="#E50914" />
              </View>
            ) : <View style={tw`h-10`} />
          )}
          renderItem={({ item }) => (
            <MovieCard 
              movie={item} 
              isFavorite={watchlist.some(m => m.imdbID === item.imdbID)} 
              onRefresh={() => getWatchlist().then(setWatchlist)} // Important for heart toggle
            />
          )}
          ListEmptyComponent={
          <View style={tw`flex-1 items-center justify-center mt-32`}>
            <View style={[tw`p-6 rounded-full mb-4`, { backgroundColor: isDarkTheme ? '#18181b' : '#f4f4f5' }]}>
              <Ionicons name="film-outline" size={60} color={isDarkTheme ? '#3f3f46' : '#a1a1aa'} />
            </View>
            <Text style={[tw`text-xl font-bold mb-2`, { color: theme.text }]}>No movies found for "{query}"</Text>
            <Text style={[tw`text-base text-center px-10`, { color: theme.tabIconDefault }]}>
              Try a different search term to find movies.
            </Text>
          </View>
          }
        />
      )}
    </View>
  );
}