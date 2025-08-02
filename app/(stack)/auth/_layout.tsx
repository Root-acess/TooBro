// 📁 app/auth/_layout.tsx (Create this file if it doesn't exist)
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true, // Show header for auth screens
        headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
        headerBackTitle: '', // Corrected: Hide back button title
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          title: 'Login', // Custom title for login page
        }}
      />
      <Stack.Screen
        name="signup"
        options={{
          title: 'Sign Up', // Custom title for signup page
        }}
      />
    </Stack>
  );
}