// 📁 app/pages/settings.tsx
import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import HeaderRightProfileIcon from '../../../components/HeaderRightProfileIcon';

export default function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <View style={{ padding: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <HeaderRightProfileIcon />
      </View>
      <Text style={{ fontSize: 22 }}>Settings ⚙️</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20 }}>
        <Text>Enable Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          style={{ marginLeft: 10 }}
        />
      </View>
    </View>
  );
}