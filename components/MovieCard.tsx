import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import tw from 'twrnc';
import { Movie } from '../types/movie';
import { saveToWatchlist, removeFromWatchlist } from '../services/storage';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { notify } from '@/services/notification';


const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 30; // Calculate width for 2 columns

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onRefresh?: () => void;
}

export const MovieCard = React.memo(({ movie, isFavorite, onRefresh }: MovieCardProps) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const toggleFavorite = async () => {
    if (isFavorite) {
      isFavorite = false;
      notify('Removed from Watchlist', 'info');
      await removeFromWatchlist(movie.imdbID);
    } else {
      await saveToWatchlist(movie);
      notify('Added to Watchlist', 'success');
      isFavorite = true;
    }
    if (onRefresh) onRefresh();
  };

  return (
    <View 
      style={[
        tw`mb-4 rounded-2xl overflow-hidden border shadow-sm`,
        { 
          width: cardWidth,
          backgroundColor: isDark ? '#18181b' : '#ffffff',
          borderColor: isDark ? '#27272a' : '#e4e4e7'
        }
      ]}
    >
      {/* Poster Container */}
      <View>
        <Image 
          source={{ uri: movie.Poster !== "N/A" ? movie.Poster : 'https://picsum.photos/200/300' }} 
          style={[tw`bg-zinc-800`, { width: cardWidth, height: 220 }]}
          resizeMode="cover"
        />
        
        {/* Heart Icon Toggle */}
        <TouchableOpacity 
          onPress={toggleFavorite}
          activeOpacity={0.8}
          style={tw`absolute top-2 right-2 bg-black/40 p-2 rounded-full`}
        >
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={22} 
            color={isFavorite ? "#ef4444" : "#ffffff"} 
          />
        </TouchableOpacity>
      </View>

      {/* Details Section */}
      <View style={tw`p-3`}>
        <Text 
          style={[tw`font-bold text-sm leading-tight`, { color: theme.text }]} 
          numberOfLines={2}
        >
          {movie.Title}
        </Text>

        <Text style={tw`text-red-600 text-[9px] font-bold uppercase tracking-tighter mb-1`}>
          {movie.Type} • {movie.Year}
        </Text>
      </View>
    </View>
  );
});