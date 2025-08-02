import { useRouter } from 'expo-router';
import { Image, TouchableOpacity } from 'react-native';

export default function HeaderRightProfileIcon() {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => router.push('../pages/setting')} style={{ marginRight: 16 }}>
      <Image
        source={{ uri: 'https://i.ibb.co/8j9rZnp/profile-icon.png' }}
        style={{ width: 32, height: 32, borderRadius: 16 }}
      />
    </TouchableOpacity>
  );
}
