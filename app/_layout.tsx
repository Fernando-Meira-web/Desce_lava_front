import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import 'react-native-reanimated';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <>
      <Stack>
        {/* TELAS FORA DAS TABS */}
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="cadastro" options={{ headerShown: false }} />

        {/* GRUPO DE TABS */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* NOT FOUND */}
        <Stack.Screen name="+not-found" />
      </Stack>

      <StatusBar style="light" />
    </>
  );
}
