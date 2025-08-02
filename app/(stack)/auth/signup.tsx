import { Button, Text, TextInput, View } from 'react-native';

export default function Signup() {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Signup 📝</Text>
      <TextInput placeholder="Name" style={{ borderBottomWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Email" style={{ borderBottomWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Password" secureTextEntry style={{ borderBottomWidth: 1, marginBottom: 20 }} />
      <Button title="Create Account" onPress={() => alert('Account Created')} />
    </View>
  );
}