import { StyleSheet, Image, Dimensions } from 'react-native';
import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';

type SkillProps = {
  name: string;
  level: number; // de 1 a 5
};

export default function TabTwoScreen() {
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
        Minhas habilidades
      </Text>

      <View style={styles.habilidades}>
        <SkillBox name="React Native" level={4} />
        <SkillBox name="Laravel" level={5} />
        <SkillBox name="Flutter" level={0} />
        <SkillBox name="Node.js" level={1} />
        <SkillBox name="TypeScript" level={1} />
        <SkillBox name="Docker" level={3} />
      </View>
    </View>
  );
}

function SkillBox({ name, level }: SkillProps) {
  return (
    <View style={styles.skillBox}>
      <Text style={styles.skillName}>{name}</Text>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((i) => (
          <FontAwesome
            key={i}
            name={i <= level ? 'star' : 'star-o'}
            size={20}
            color="#FFD700" // dourado
            style={{ marginHorizontal: 2 }}
          />
        ))}
      </View>
    </View>
  );
}

const { width } = Dimensions.get("window");

// largura mínima do card
const CARD_WIDTH = width / 3;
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
  habilidades: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 8,
  },
  skillBox: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    width: CARD_WIDTH,
  },
  skillName: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  starsRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
});
