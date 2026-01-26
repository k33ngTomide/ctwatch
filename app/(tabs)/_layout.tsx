import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome, Ionicons } from '@expo/vector-icons';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  // Custom CTWatch Red, but falls back to theme tint if needed
  const activeColor = '#E50914'; 

  return (
    <Tabs
      screenOptions={{
        // Uses the Theme's tint color, or our specific CTWatch Red
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tabIconDefault,
        
        // Header and TabBar background styles that adapt to Dark/Light mode
        headerStyle: {
          backgroundColor: colorScheme === 'dark' ? '#111' : '#fff',
        },
        headerTintColor: Colors[colorScheme ?? 'light'].text,
        tabBarStyle: {
          backgroundColor: colorScheme === 'dark' ? '#111' : '#fff',
          borderTopWidth: 1,
          borderTopColor: colorScheme === 'dark' ? '#222' : '#eee',
        },
        // Standard boilerplate fix for web hydration
        headerShown: useClientOnlyValue(false, true),

      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'CTWatch',
          tabBarIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="book"
        options={{
          title: 'Books',
          tabBarIcon: ({ color }) => <Ionicons name="book" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="watchlist"
        options={{
          title: 'Watchlist',
          tabBarIcon: ({ color }) => <FontAwesome name="bookmark" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="readlist"
        options={{
          title: 'Readlist',
          tabBarIcon: ({ color }) => <Ionicons name="book" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}