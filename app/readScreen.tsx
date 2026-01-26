import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useRouter, useLocalSearchParams } from 'expo-router';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';

// Theme Imports
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ReaderScreen() {
  const router = useRouter();
  const { url, title } = useLocalSearchParams<{ url: string; title: string }>();
  
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  return (
    <SafeAreaView style={[tw`flex-1`, { backgroundColor: theme.background }]}>
      {/* Custom Header */}
      <View style={[
        tw`flex-row items-center justify-between px-4 py-3 border-b`,
        { backgroundColor: theme.background, borderColor: isDark ? '#27272a' : '#e4e4e7' }
      ]}>
        <TouchableOpacity onPress={() => router.back()} style={tw`flex-row items-center`}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        
        <Text style={[tw`flex-1 text-center font-semibold px-4`, { color: theme.text }]} numberOfLines={1}>
          {title || "Reading Mode"}
        </Text>

        <TouchableOpacity onPress={() => { /* Optional: Refresh or Share logic */ }}>
          <Ionicons name="ellipsis-horizontal" size={20} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* Progress Line Loader */}
      {loading && (
        <View style={[tw`h-1 w-full bg-zinc-200`, { backgroundColor: isDark ? '#27272a' : '#e4e4e7' }]}>
          <View 
            style={[
              tw`h-full bg-blue-500`, 
              { width: `${progress * 100}%` }
            ]} 
          />
        </View>
      )}

      {/* WebView Content */}
      <WebView
        source={{ uri: url }}
        style={[tw`flex-1`, { backgroundColor: '#e5efc5ff' }]}
        onLoadProgress={({ nativeEvent }) => setProgress(nativeEvent.progress)}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        // Ensures the web content respects dark mode if the site supports it
      />
    </SafeAreaView>
  );
}