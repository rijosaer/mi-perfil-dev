import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

// TODO: reemplaza con tus propias habilidades favoritas
const SKILLS: string[] = ['TypeScript', 'React Native', 'Node.js'];

export default function App() {
  const [likes, setLikes] = useState<number>(0);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />
      <ScrollView contentContainerStyle={styles.container} style={styles.scroll}>
        <View style={styles.card}>
          <View style={styles.avatarWrapper}>
            <Image
              // TODO: reemplaza por tu foto (URL o require('./assets/foto.png'))
              source={{ uri: 'https://avatars.githubusercontent.com/u/9919?v=4' }}
              style={styles.avatar}
            />
            <View style={styles.statusDot} />
          </View>

          <Text style={styles.name}>Tu Nombre Completo</Text>
          <Text style={styles.role}>Estudiante de Ingeniería · Dev en formación</Text>

          <Text style={styles.bio}>
            Breve biografía: cuéntanos quién eres, qué te apasiona construir
            y hacia dónde va tu camino como desarrollador.
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>{'>'} stack.favoritas</Text>
          <View style={styles.badgeRow}>
            {SKILLS.map((skill) => (
              <View key={skill} style={styles.badge}>
                <Text style={styles.badgeText}>{skill}</Text>
              </View>
            ))}
          </View>

          <Pressable
            onPress={() => setLikes((prev) => prev + 1)}
            style={({ pressed }) => [
              styles.likeButton,
              pressed && styles.likeButtonPressed,
            ]}
          >
            <Text style={styles.likeIcon}>⚡</Text>
            <Text style={styles.likeText}>{likes} reacciones</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const ACCENT = '#7CE38B'; // verde estilo terminal
const BG = '#0D1117'; // fondo oscuro tipo editor de código

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: BG },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#161B22',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#30363D',
    alignItems: 'center',
  },
  avatarWrapper: { position: 'relative', marginBottom: 16 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: ACCENT,
  },
  statusDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: ACCENT,
    borderWidth: 2,
    borderColor: '#161B22',
  },
  name: { color: '#F0F6FC', fontSize: 22, fontWeight: '700' },
  role: { color: ACCENT, fontSize: 13, marginTop: 4, fontFamily: 'monospace' },
  bio: {
    color: '#8B949E',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#30363D',
    marginVertical: 18,
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    color: '#8B949E',
    fontFamily: 'monospace',
    fontSize: 13,
    marginBottom: 10,
  },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  badge: {
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: ACCENT,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  badgeText: { color: ACCENT, fontSize: 12, fontFamily: 'monospace' },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 999,
    gap: 8,
  },
  likeButtonPressed: { backgroundColor: '#5FCB70', transform: [{ scale: 0.97 }] },
  likeIcon: { fontSize: 16 },
  likeText: { color: '#0D1117', fontWeight: '700', fontSize: 15 },
});
