// 📁 app/pages/_layout.tsx
import { Stack } from 'expo-router';
import HeaderRightProfileIcon from '../../../components/HeaderRightProfileIcon';

export default function PagesLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="partners"
        options={{
          headerShown: false, // Show header for this specific screen
          title: 'Find Travel Partners', // Custom title for partners page
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          headerBackTitle: '', // This IS correct for Stack.Screen
        }}
      />
      <Stack.Screen
        name="chat"
        options={{
          headerShown: true,
          title: 'Chat', // Custom title for chat page
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          headerBackTitle: '', // This IS correct for Stack.Screen
        }}
      />
      <Stack.Screen
        name="setting"
        options={{
          headerShown: true,
          title: 'Settings', // Custom title for settings page
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          headerBackTitle: '', // This IS correct for Stack.Screen
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          headerShown: true,
          title: 'About Us', // Custom title for about page
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          headerBackTitle: '', // This IS correct for Stack.Screen
        }}
      />
      <Stack.Screen
        name="feedback"
        options={{
          headerShown: true,
          title: 'Feedback', // Custom title for feedback page
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          headerBackTitle: '', // This IS correct for Stack.Screen
        }}
      />
      <Stack.Screen
        name="matches/[matchId]"
        options={{
          headerShown: true,
          title: 'Partner Details', // Custom title for match details page
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          headerBackTitle: '', // This IS correct for Stack.Screen
        }}
      />
    </Stack>
  );
}