import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, TextInput, ActivityIndicator, Text } from 'react-native';
import axios from 'axios';
import tw from 'twrnc';
import { BookCard } from '@/components/BookCard'; // Ensure this path matches your setup
import { Ionicons } from '@expo/vector-icons';

// Theme & Helpers
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { notify } from '@/services/notification';
import { getReadlist } from '@/services/storage';
import readlist from './readlist';
import { useFocusEffect } from 'expo-router';

export default function BookScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDarkTheme = colorScheme === 'dark';

  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [readlist, setReadlist] = useState<any[]>([]);


  // Core Fetch Logic
  const fetchBooks = async (searchQuery: string, pageNum: number, isInitial: boolean = false) => {
    if (isInitial) setLoading(true);
    else setLoadingMore(true);

    // Gutendex uses ?search= for queries and ?page= for pagination
    const baseUrl = process.env.EXPO_PUBLIC_GUTENDEX_BASE_URL;
    const params = searchQuery 
      ? `?search=${encodeURIComponent(searchQuery)}&page=${pageNum}` 
      : `?page=${pageNum}`;

    try {
      const res = await axios.get(`${baseUrl}${params}`);
      const newBooks = res.data.results;
      
      setNextUrl(res.data.next); // API provides the next page URL
      
      if (isInitial) {
        setBooks(newBooks);
      } else {
        setBooks(prev => [...prev, ...newBooks]);
      }
    } catch (err) {
      console.error("Book Fetch Error:", err);
      notify('Error fetching books.', 'error');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Initial Load & Search
  const handleSearch = (text: string) => {
    setQuery(text);
    setPage(1);
    fetchBooks(text, 1, true);
  };

  const loadMore = () => {
    if (loadingMore || !nextUrl) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchBooks(query, nextPage, false);
  };

  useEffect(() => {
    fetchBooks('', 1, true); // Initial load with empty query
  }, []);

   useFocusEffect(
      useCallback(() => {
        getReadlist().then(setReadlist);
      }, [])
    );

  return (
    <View style={[tw`flex-1 p-4`, { backgroundColor: theme.background }]}>
      {/* Search Input matching Movie Screen */}
      <TextInput 
        style={[
          tw`p-4 rounded-xl mb-4 border`,
          { 
            backgroundColor: isDarkTheme ? '#18181b' : '#f4f4f5',
            color: theme.text,
            borderColor: isDarkTheme ? '#27272a' : '#e4e4e7'
          }
        ]}
        placeholder="Search Library (e.g. Dickens, Pride...)"
        placeholderTextColor={isDarkTheme ? '#71717a' : '#a1a1aa'}
        onSubmitEditing={(e) => handleSearch(e.nativeEvent.text)}
        returnKeyType="search"
      />
      
      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" style={tw`mt-10`} />
      ) : (
        <FlatList
          data={books}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={tw`justify-between px-2 gap-2`}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={() => (
            loadingMore ? (
              <View style={tw`py-4`}>
                <ActivityIndicator color="#3b82f6" />
              </View>
            ) : <View style={tw`h-10`} />
          )}
          renderItem={({ item }) => (
            <BookCard 
              book={item} 
              isFavorite={readlist.some(readBook => readBook.id === item.id)} 
              onRefresh={() => getReadlist().then(setReadlist)} 
            />
          )}
          ListEmptyComponent={
            <View style={tw`flex-1 items-center justify-center mt-32`}>
              <View style={[tw`p-6 rounded-full mb-4`, { backgroundColor: isDarkTheme ? '#18181b' : '#f4f4f5' }]}>
                <Ionicons name="book-outline" size={60} color={isDarkTheme ? '#3f3f46' : '#a1a1aa'} />
              </View>
              <Text style={[tw`text-xl font-bold mb-2`, { color: theme.text }]}>No books found</Text>
              <Text style={[tw`text-base text-center px-10`, { color: theme.tabIconDefault }]}>
                Try searching for a classic title or author.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}