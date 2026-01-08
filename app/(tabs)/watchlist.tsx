import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useFocusEffect } from 'expo-router';
import tw from 'twrnc';
import { getWatchlist, removeFromWatchlist } from '../../services/storage';
import { Movie } from '../../types/movie';
import { Ionicons } from '@expo/vector-icons';

// Theme Imports
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { notify } from '@/services/notification';

export default function WatchlistScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const data = await getWatchlist();
    setWatchlist(data);
  };

  const handleRemove = async (id: string) => {
    const updated = await removeFromWatchlist(id);
    notify('Removed from Watchlist', 'info');
    setWatchlist(updated);
  };

  return (
    <View style={[tw`flex-1 p-4`, { backgroundColor: theme.background }]}>
      <Text style={[tw`text-3xl font-extrabold mb-6 tracking-tight`, { color: theme.text }]}>
        My Watchlist
      </Text>

      <FlatList
        data={watchlist}
        keyExtractor={(item) => item.imdbID}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={tw`flex-1 items-center justify-center mt-32`}>
            <View style={[tw`p-6 rounded-full mb-4`, { backgroundColor: isDark ? '#18181b' : '#f4f4f5' }]}>
              <Ionicons name="film-outline" size={60} color={isDark ? '#3f3f46' : '#a1a1aa'} />
            </View>
            <Text style={[tw`text-xl font-bold mb-2`, { color: theme.text }]}>Your list is empty</Text>
            <Text style={[tw`text-base text-center px-10`, { color: theme.tabIconDefault }]}>
              Start adding your favorite movies from the search tab to see them here!
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View 
            style={[
              tw`flex-row mb-4 rounded-2xl overflow-hidden border shadow-sm`,
              { 
                backgroundColor: isDark ? '#18181b' : '#ffffff',
                borderColor: isDark ? '#27272a' : '#e4e4e7'
              }
            ]}
          >
            {/* Poster Section */}
            <Image 
              source={{ uri: item.Poster !== "N/A" ? item.Poster : 'https://picsum.photos/200/300' }} 
              style={tw`w-24 h-32 bg-zinc-800`}
              resizeMode="cover"
            />
            
            {/* Content Section */}
            <View style={tw`p-4 flex-1 justify-between`}>
              <View>
                <Text style={tw`text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1`}>
                  {item.Year}
                </Text>
                <Text style={[tw`font-bold text-lg leading-tight`, { color: theme.text }]} numberOfLines={1}>
                  {item.Title}
                </Text>
              </View>
              
              <TouchableOpacity 
                onPress={() => handleRemove(item.imdbID)}
                activeOpacity={0.6}
                style={tw`flex-row items-center bg-red-500/10 self-start px-3 py-1.5 rounded-lg border border-red-500/20`}
              >
                <Ionicons name="trash-outline" size={14} color="#ef4444" />
                <Text style={tw`text-red-500 ml-2 text-xs font-bold`}>REMOVE</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}