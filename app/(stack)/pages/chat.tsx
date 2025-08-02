import { Text, View } from 'react-native';
import HeaderRightProfileIcon from '../../../components/HeaderRightProfileIcon';

export default function Chat() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', width: '100%' }}>
        <HeaderRightProfileIcon />
      </View>
      <Text style={{ fontSize: 24 }}>Chat 💬</Text>
      <Text>Start talking to your travel buddy!</Text>
    </View>
  );
}
