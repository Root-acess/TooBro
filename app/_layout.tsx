// 📁 app/_layout.tsx
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler'; // <--- IMPORT THIS!

export default function RootLayout() {
  return (
    // <--- WRAP YOUR ENTIRE STACK WITH GestureHandlerRootView!
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* This ensures no top-level header is shown for the entire app. */}
        {/* Individual layouts like (tabs)/_layout.tsx and pages/_layout.tsx
            will then manage their own headers. */}
      </Stack>
    </GestureHandlerRootView>
  );
}