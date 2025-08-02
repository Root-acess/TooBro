import { Button, Text, TextInput, View } from 'react-native';

export default function Login() {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Login 🔐</Text>
      <TextInput placeholder="Email" style={{ borderBottomWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Password" secureTextEntry style={{ borderBottomWidth: 1, marginBottom: 20 }} />
      <Button title="Login" onPress={() => alert('Logged In')} />
    </View>
  );
}