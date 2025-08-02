import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import HeaderRightProfileIcon from '../../components/HeaderRightProfileIcon';

export default function Profile() {
  const [name, setName] = useState('John Doe');
  const [bio, setBio] = useState('Love solo travel and meeting new people!');

  return (
    
    <View style={{ flex: 1, padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <HeaderRightProfileIcon />
      </View>
      <Text style={{ fontSize: 22 }}>My Profile 👤</Text>
      <Text>Name:</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={{ borderBottomWidth: 1, marginBottom: 10 }}
      />
      <Text>Bio:</Text>
      <TextInput
        value={bio}
        onChangeText={setBio}
        multiline
        style={{ borderWidth: 1, padding: 5, height: 80 }}
      />
      <Button title="Update Profile" onPress={() => alert('Profile updated!')} />
    </View>
  );
}