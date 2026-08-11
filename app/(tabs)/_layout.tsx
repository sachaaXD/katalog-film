import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';

// Layout untuk tab navigasi aplikasi.
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // Atur warna icon tab berdasarkan tema terang/gelap.
        tabBarActiveTintColor: '#F5C451',
        tabBarInactiveTintColor: '#777777',
        tabBarStyle: {
          backgroundColor: '#171717',
          borderTopColor: '#292929',
          height: 68,
          paddingTop: 7,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
