import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Platform,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

/**
 * Perfil de desarrollador - Semana 1
 * Concepto: tarjeta con estética de editor de código oscuro.
 */

const NOMBRE = 'Ricardo Luis Boyacá Pérez';
const INICIALES = 'RB';
const ROL = 'Ingeniería en Sistemas';

const BIO =
  'Construyo aplicaciones para resolver cosas de mi día a día. ' +
  'No me considero experto en programación: aprendo cuando algo que ' +
  'necesito todavía no existe y me toca hacerlo.';

const SKILLS: readonly string[] = ['TypeScript', 'React Native', 'Expo'];

const PROYECTO_ACTUAL = 'App para gestionar mi boda por la iglesia';

// 'monospace' solo resuelve en Android; en iOS hay que nombrar la fuente real.
const MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });

export default function App() {
  const [likes, setLikes] = useState<number>(0);

  const sumarLike = (): void => setLikes((prev) => prev + 1);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
        <View style={styles.card}>
          {/* Barra superior tipo ventana de editor */}
          <View style={styles.windowBar}>
            <View style={styles.dots}>
              <View style={[styles.windowDot, { backgroundColor: '#FF5F57' }]} />
              <View style={[styles.windowDot, { backgroundColor: '#FEBC2E' }]} />
              <View style={[styles.windowDot, { backgroundColor: '#28C840' }]} />
            </View>
            <Text style={styles.fileName}>perfil.tsx</Text>
          </View>

          <View style={styles.body}>
            <View style={styles.avatarWrapper}>
              <Image
                source={require('./assets/avatar.png')}
                style={styles.avatar}
                accessibilityLabel={`Avatar de ${NOMBRE}`}
              />
              {/* Iniciales sobre el degradado. Al poner una foto real,
                  borra este <Text> y cambia el source del <Image>. */}
              <Text style={styles.initials}>{INICIALES}</Text>
              <View style={styles.statusDot} />
            </View>

            <Text style={styles.name}>{NOMBRE}</Text>
            <Text style={styles.role}>{ROL}</Text>

            <Text style={styles.bio}>{BIO}</Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>{'const'} stack = [</Text>
            <View style={styles.badgeRow}>
              {SKILLS.map((skill) => (
                <View key={skill} style={styles.badge}>
                  <Text style={styles.badgeText}>{skill}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.sectionClose}>];</Text>

            <View style={styles.projectBox}>
              <Text style={styles.projectLabel}>{'// construyendo ahora'}</Text>
              <Text style={styles.projectName}>{PROYECTO_ACTUAL}</Text>
            </View>

            <Pressable
              onPress={sumarLike}
              accessibilityRole="button"
              accessibilityLabel={`Reaccionar. Van ${likes} reacciones`}
              style={({ pressed }) => [
                styles.likeButton,
                pressed && styles.likeButtonPressed,
              ]}
            >
              <Text style={styles.likeIcon}>{'⚡'}</Text>
              <Text style={styles.likeText}>
                {likes} {likes === 1 ? 'reacción' : 'reacciones'}
              </Text>
            </Pressable>

            <Text style={styles.hint}>toca el botón para reaccionar</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const ACCENT = '#7CE38B'; // verde terminal
const BG = '#0D1117'; // fondo tipo editor oscuro
const SURFACE = '#161B22';
const BORDER = '#30363D';
const MUTED = '#8B949E';

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: BG },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingVertical: 48,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: SURFACE,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    overflow: 'hidden',
  },
  windowBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#0D1117',
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  dots: { flexDirection: 'row', gap: 6 },
  windowDot: { width: 10, height: 10, borderRadius: 5 },
  fileName: {
    flex: 1,
    textAlign: 'center',
    color: MUTED,
    fontFamily: MONO,
    fontSize: 12,
    marginRight: 42, // compensa el ancho de los dots para centrar el título
  },
  body: { alignItems: 'center', padding: 24 },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 2,
    borderColor: ACCENT,
  },
  initials: {
    position: 'absolute',
    color: '#F0F6FC',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: 2,
  },
  statusDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: ACCENT,
    borderWidth: 3,
    borderColor: SURFACE,
  },
  name: {
    color: '#F0F6FC',
    fontSize: 21,
    fontWeight: '700',
    textAlign: 'center',
  },
  role: {
    color: ACCENT,
    fontFamily: MONO,
    fontSize: 13,
    marginTop: 6,
  },
  bio: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 14,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: BORDER,
    marginVertical: 20,
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    color: MUTED,
    fontFamily: MONO,
    fontSize: 12,
  },
  sectionClose: {
    alignSelf: 'flex-start',
    color: MUTED,
    fontFamily: MONO,
    fontSize: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 10,
    paddingLeft: 14,
  },
  badge: {
    backgroundColor: BG,
    borderWidth: 1,
    borderColor: ACCENT,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 13,
  },
  badgeText: { color: ACCENT, fontSize: 12, fontFamily: MONO },
  projectBox: {
    width: '100%',
    backgroundColor: BG,
    borderLeftWidth: 3,
    borderLeftColor: '#58A6FF',
    borderRadius: 8,
    padding: 14,
    marginTop: 20,
  },
  projectLabel: { color: '#58A6FF', fontFamily: MONO, fontSize: 11 },
  projectName: { color: '#C9D1D9', fontSize: 14, marginTop: 6, lineHeight: 20 },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT,
    paddingVertical: 13,
    paddingHorizontal: 26,
    borderRadius: 999,
    gap: 8,
    marginTop: 24,
  },
  likeButtonPressed: {
    backgroundColor: '#5FCB70',
    transform: [{ scale: 0.97 }],
  },
  likeIcon: { fontSize: 16 },
  likeText: { color: BG, fontWeight: '700', fontSize: 15 },
  hint: { color: '#4D5560', fontSize: 11, fontFamily: MONO, marginTop: 12 },
});
