import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { Slot } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { NavBar } from '@/components/NavBar';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync();

// The root layout wraps every page. <Slot /> renders whichever route matches the URL.
export default function RootLayout() {
  const [loaded] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.snow }}>
      <StatusBar style="dark" />
      <NavBar />
      <Slot />
    </View>
  );
}
