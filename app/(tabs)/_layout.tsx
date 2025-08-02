// 📁 app/(tabs)/_layout.tsx
import { FontAwesome } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import HeaderRightProfileIcon from '../../components/HeaderRightProfileIcon';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // <--- CHANGED TO TRUE: This will show the headers defined in each Tabs.Screen
        tabBarStyle: {
          backgroundColor: '#fff',
          paddingVertical: 5,
          height: 60, // Adjust height if needed
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
          // Removed: marginTop: 60, as this would push the BOTTOM tab bar down.
          // Top spacing for content should be handled within each screen's View.
        },
        tabBarActiveTintColor: '#007aff',
        tabBarInactiveTintColor: '#8e8e93',
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTitle: 'Welcome to TravelMate 🌍', // Custom header title
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          headerTitle: 'Explore Destinations 🧭', // Custom header title
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="search" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'My Profile 👤', // Custom header title
          headerTitleStyle: { fontSize: 20, fontWeight: 'bold' },
          headerRight: () => <HeaderRightProfileIcon />,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),
        }}
      />
      {/* Hide other tab screens from the tab bar but keep them routable if needed */}
      <Tabs.Screen name="partners" options={{ href: null }} />
      <Tabs.Screen name="chat" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  );
}