import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { theme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Grid, Calendar, Heart, User } from 'lucide-react-native';

export default function TabLayout() {
  // Toujours utiliser le thème clair pour la tab bar
  const bgColor = theme.colors.surface;
  const activeColor = theme.colors.brunDore;
  const inactiveColor = theme.colors.textDisabled;

  const insets = useSafeAreaInsets();
  
  // Ajouter un coussin supplémentaire basé sur insets.bottom
  const paddingBottom = Platform.OS === 'ios' ? insets.bottom + 12 : 12;
  const tabHeight = Platform.OS === 'ios' ? 65 + insets.bottom : 65;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: bgColor,
          borderTopColor: theme.colors.borderLight,
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: paddingBottom,
          height: tabHeight,
          borderTopLeftRadius: theme.radius.lg,
          borderTopRightRadius: theme.radius.lg,
          position: 'absolute',
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontFamily: theme.typography.fontBody,
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explorer',
          tabBarIcon: ({ color, focused }) => <Search size={22} color={color} strokeWidth={focused ? 2.5 : 2} />,
        }}
      />
      <Tabs.Screen
        name="inspiration"
        options={{
          title: 'Inspiration',
          tabBarIcon: ({ color, focused }) => <Grid size={22} color={color} strokeWidth={focused ? 2.5 : 2} />,
        }}
      />
      <Tabs.Screen
        name="appointments"
        options={{
          title: 'Mes RDV',
          tabBarIcon: ({ color, focused }) => <Calendar size={22} color={color} strokeWidth={focused ? 2.5 : 2} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favoris',
          tabBarIcon: ({ color, focused }) => <Heart size={22} color={color} strokeWidth={focused ? 2.5 : 2} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => <User size={22} color={color} strokeWidth={focused ? 2.5 : 2} />,
        }}
      />
    </Tabs>
  );
}
