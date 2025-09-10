import { StyleSheet, Image, Pressable, Linking } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
  const name = 'Ygor Roberto Guedes';
  const bio = 'Programador full-stack, fã de Laravel e React Native. Curto aprender, compartilhar e construir produtos úteis.';

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/Ygor.jpg')}
        style={styles.avatar}
        accessibilityLabel='Foto de perfil'
      />

      <Text
        style={styles.name}
        lightColor='rgba(0,0,0,0.9)'
        darkColor='rgba(255,255,255,0.95)'
      >
        {name}
      </Text>

      <Text
        style={styles.bio}
        lightColor='rgba(0,0,0,0.9)'
        darkColor='rgba(255,255,255,0.95)'
      >
        {bio}
      </Text>

      <View style={styles.socialRow}>
        <SocialButton
          label="GitHub"
          onPress={() => Linking.openURL('https://github.com/ygorrobertoguedes')}
        />
        <SocialButton
          label="LinkedIn"
          onPress={() => Linking.openURL('https://www.linkedin.com/in/ygorrobertoguedes/')}
        />
        <SocialButton
          label="Instagram"
          onPress={() => Linking.openURL('https://www.instagram.com/ygorrobertoguedes')}
        />
      </View>
    </View>
  );
}

function SocialButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}>
      <Text style={styles.chipText}>{label}</Text>
    </Pressable>
  );
}

const WIDTH = 120;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 48,
    gap: 10,
  },
  avatar: {
    width: WIDTH,
    height: WIDTH,
    borderRadius: WIDTH / 2,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  bio: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 18,
    paddingHorizontal: 8,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  chip: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  chipPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }]
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  link: {
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  email: {
    fontSize: 15,
    fontWeight: '600',
  }
});
