import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// ponytail: single screen for A1; tabs + dynamic routes arrive in A3.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
