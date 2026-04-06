import React from 'react';
import { Stack } from 'expo-router';
import { theme } from '@/constants/theme';

export default function BookingLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.backgroundWarm,
        },
        headerTintColor: theme.colors.ebene,
        headerTitleStyle: {
          fontFamily: theme.typography.fontDisplay,
          fontSize: 17,
          fontWeight: '700',
        },
        headerShadowVisible: false,
        headerBackTitle: 'Retour',
        contentStyle: {
          backgroundColor: theme.colors.backgroundWarm,
        },
      }}
    >
      <Stack.Screen
        name="services"
        options={{ title: 'Choix de la prestation' }}
      />
      <Stack.Screen
        name="calendar"
        options={{ title: 'Date et Heure' }}
      />
      <Stack.Screen
        name="confirm"
        options={{ title: 'Confirmation' }}
      />
    </Stack>
  );
}
