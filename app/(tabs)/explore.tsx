import { FlatList, Text, View } from 'react-native';
import HeaderRightProfileIcon from '../../components/HeaderRightProfileIcon';

const destinations = ['Bali', 'Paris', 'New York', 'Tokyo', 'Goa'];

export default function Explore() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <HeaderRightProfileIcon />
      </View>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>Explore Destinations 🧭</Text>
      <FlatList
        data={destinations}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Text style={{ padding: 10 }}>{item}</Text>}
      />
    </View>
  );
}