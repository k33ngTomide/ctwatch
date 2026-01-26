import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useFocusEffect } from 'expo-router';
import tw from 'twrnc';
import { getReadlist, removeFromReadlist } from '../../services/storage';
import { Ionicons } from '@expo/vector-icons';

// Theme Imports
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { notify } from '@/services/notification';

export default function ReadlistScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const [readlist, setReadlist] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const data = await getReadlist();
    setReadlist(data);
  };

  const handleRemove = async (title: string) => {
    const updated = await removeFromReadlist(title);
    notify('Removed from Library', 'info');
    setReadlist(updated);
  };

  return (
    <View style={[tw`flex-1 p-4`, { backgroundColor: theme.background }]}>
      <Text style={[tw`text-3xl font-extrabold mb-6 tracking-tight`, { color: theme.text }]}>
        My Readlist
      </Text>

      <FlatList
        data={readlist}
        keyExtractor={(item) => item.title}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={tw`flex-1 items-center justify-center mt-32`}>
            <View style={[tw`p-6 rounded-full mb-4`, { backgroundColor: isDark ? '#18181b' : '#f4f4f5' }]}>
              <Ionicons name="book-outline" size={60} color={isDark ? '#3f3f46' : '#a1a1aa'} />
            </View>
            <Text style={[tw`text-xl font-bold mb-2`, { color: theme.text }]}>Your library is empty</Text>
            <Text style={[tw`text-base text-center px-10`, { color: theme.tabIconDefault }]}>
              Explore the books tab and save your favorite classics here.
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
            {/* Book Cover Section */}
            <Image 
              source={{ uri: item.formats['image/jpeg'] || 'https://picsum.photos/200/300' }} 
              style={tw`w-24 h-32 bg-zinc-800`}
              resizeMode="cover"
            />
            
            {/* Content Section */}
            <View style={tw`p-4 flex-1 justify-between`}>
              <View>
                <Text style={tw`text-blue-500 text-[9px] font-bold uppercase tracking-widest mb-1`} numberOfLines={1}>
                  {item.authors?.[0]?.name || 'Unknown Author'}
                </Text>
                <Text style={[tw`font-bold text-lg leading-tight`, { color: theme.text }]} numberOfLines={2}>
                  {item.title}
                </Text>
              </View>
              
              <TouchableOpacity 
                onPress={() => handleRemove(item.title)}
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