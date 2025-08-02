import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import HeaderRightProfileIcon from '../../../../components/HeaderRightProfileIcon';

export default function MatchDetails() {
  const { matchId } = useLocalSearchParams();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', width: '100%' }}>
        <HeaderRightProfileIcon />
      </View>
      <Text style={{ fontSize: 22 }}>Partner Match 🔗</Text>
      <Text>Viewing profile of match ID: {matchId}</Text>
    </View>
  );
}
