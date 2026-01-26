import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions, Linking } from 'react-native';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { removeFromReadlist, saveToReadlist } from '@/services/storage';
import { notify } from '@/services/notification';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 30;

// Note: You may want to move this interface to your types file
interface Book {
  title: string;
  authors: { name: string }[];
  subjects: string[];
  formats: {
    'image/jpeg'?: string;
    'text/html'?: string;
    'text/plain'?: string;
  };
}

interface BookCardProps {
  book: Book;
  isFavorite: boolean;
  onRefresh?: () => void;
}

export const BookCard = React.memo(({ book, isFavorite, onRefresh }: BookCardProps) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const authorNames = book.authors.map((author) => author.name).join(', ');

  const router = useRouter();
 
const handleLink = (url?: string, title?: string) => {
  if (url) {
    router.push({
      pathname: '/readScreen',
      params: { url: url, title: title }
    });
  }
};

  const toggleFavorite = async () => {
      if (isFavorite) {
        isFavorite = false;
        notify('Removed from Readlist', 'info');
        await removeFromReadlist(book.title);
      } else {
        await saveToReadlist(book);
        notify('Added to Readlist', 'success');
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
      {/* Cover Image Section */}
      <View>
        <Image 
          source={{ uri: book.formats['image/jpeg'] || 'https://picsum.photos/200/300' }} 
          style={[tw`bg-zinc-800`, { width: cardWidth, height: 220 }]}
          resizeMode="cover"
        />
        
        {/* Genre/Subject Badge (Top Left) */}
        {book.subjects.length > 0 && (
          <View style={tw`absolute top-2 left-2 bg-blue-600/90 px-2 py-0.5 rounded-md`}>
            <Text style={tw`text-white text-[8px] font-bold uppercase`}>
              {book.subjects[0].split(' ').slice(0, 1)}
            </Text>
          </View>
        )}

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
      <View style={tw`p-3 flex-1`}>
        <Text 
          style={[tw`font-bold text-lg leading-tight mb-1`, { color: theme.text }]} 
          numberOfLines={2}
        >
          {book.title}
        </Text>
        <Text 
          style={[tw`text-xs mb-2`, { color: isDark ? '#a1a1aa' : '#71717a' }]} 
          numberOfLines={1}
        >
          {authorNames}
        </Text>

        {/* Action Buttons */}
        <View style={tw`flex-row justify-between mt-auto pt-2`}>
          <TouchableOpacity 
            onPress={() =>  handleLink(book.formats['text/html'], book.title)}
            style={tw`bg-transparent border border-blue-500 px-3 py-1.5 rounded-lg`}
          >
            <Text style={tw`text-blue-500 text-[15px] font-bold uppercase`}>Read</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => handleLink(book.formats['text/plain'], book.title)}
            style={tw`bg-blue-600 px-3 py-1.5 rounded-lg`}
          >
            <Text style={tw`text-white text-[15px] font-bold uppercase`}>Get</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});