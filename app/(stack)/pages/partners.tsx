// 📁 app/pages/partners.tsx
import { Link } from 'expo-router';
import { useState } from 'react';
import { Button, ScrollView, Text, TextInput, View } from 'react-native';
import HeaderRightProfileIcon from '../../../components/HeaderRightProfileIcon';

export default function Partners() {
  const [destination, setDestination] = useState('');
  const [interests, setInterests] = useState('');

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <HeaderRightProfileIcon />
      </View>
      <Text style={{ fontSize: 22 }}>Search Travel Partners 🔍</Text>
      <TextInput
        placeholder="Destination"
        value={destination}
        onChangeText={setDestination}
        style={{ borderBottomWidth: 1, marginVertical: 10 }}
      />
      <TextInput
        placeholder="Interests (hiking, beaches...)"
        value={interests}
        onChangeText={setInterests}
        style={{ borderBottomWidth: 1, marginBottom: 20 }}
      />
      <Link href="/pages/matches/123" asChild>
        <Button title="Search" />
      </Link>
    </ScrollView>
  );
}