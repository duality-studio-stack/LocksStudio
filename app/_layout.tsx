import '../global.css';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFonts } from 'expo-font';
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';
import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
  PlayfairDisplay_400Regular_Italic,
  PlayfairDisplay_600SemiBold_Italic,
} from '@expo-google-fonts/playfair-display';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth';

// Prevent auto hide while fonts are loading
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { isLoggedIn, role } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();

  const [loaded, error] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    PlayfairDisplay_400Regular,
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
    PlayfairDisplay_400Regular_Italic,
    PlayfairDisplay_600SemiBold_Italic,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  // Auth redirect
  useEffect(() => {
    if (!loaded) return;

    // Index (Splash) and Onboarding handle their own navigation or are open to all.
    const currentSegment = segments[0] as string | undefined;
    const isRootOrOnboarding = !currentSegment || currentSegment === '(index)' || currentSegment === 'index' || currentSegment === 'onboarding' || currentSegment === 'welcome-tour';

    if (isRootOrOnboarding) {
      return;
    }

    const inAuthGroup = currentSegment === 'login' || currentSegment === 'signup';

    if (!isLoggedIn && !inAuthGroup) {
      router.replace('/login');
    } else if (isLoggedIn && inAuthGroup) {
      if (role === 'pro') {
        router.replace('/(pro)');
      } else {
        router.replace('/(tabs)');
      }
    }
  }, [isLoggedIn, loaded, segments]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(pro)" />
        <Stack.Screen name="pro/[id]" />
        <Stack.Screen name="booking/[id]" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="help" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="index" />
        <Stack.Screen name="create-service" />
        <Stack.Screen name="my-services" />
        <Stack.Screen name="create-client" />
        <Stack.Screen name="client/[id]" />
        <Stack.Screen name="edit-pro-profile" />
        <Stack.Screen name="locks-ordonnance-create" />
        <Stack.Screen name="locks-ordonnance-send" />
        <Stack.Screen name="locks-ordonnances" />
        <Stack.Screen name="locks-ordonnance-detail" />
        <Stack.Screen name="pro-stripe-account" />
        <Stack.Screen name="pro-virements" />
        <Stack.Screen name="booking-confirmation" />
        <Stack.Screen name="pro-saisie-code" />
        <Stack.Screen name="pro-prestation-validee" />
        <Stack.Screen name="appointment/[id]" />
        <Stack.Screen name="pro-profile-views" />
        <Stack.Screen name="payment-history" />
        <Stack.Screen name="welcome-tour" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
