import "./global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";


export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="cadastro" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="recuperar-senha" />
        <Stack.Screen name="+not-found" />
      </Stack>

      <StatusBar style="light" />
    </>
  );
}
