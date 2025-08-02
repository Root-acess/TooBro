import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function MatchDetails() {
  const { matchId } = useLocalSearchParams();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22 }}>Partner Match 🔗</Text>
      <Text>Viewing profile of match ID: {matchId}</Text>
    </View>
  );
}