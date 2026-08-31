# 🤖 Bitácora de Auditoría de IA (AI-LOG) - Semana 1

**Estudiante:** Ricardo Luis Boyacá Pérez
**Fecha:** 30 de agosto de 2026
**Proyecto:** `mi-perfil-dev` — Expo + React Native (New Architecture) + TypeScript

---

## 1. Prompt de Configuración Utilizado

Este es el prompt de sistema que le di a la IA. Está guardado en el archivo
[`.cursorrules`](.cursorrules) del repositorio para que aplique en todas las
peticiones y no tener que repetirlo cada vez:

```
Actúa como un Junior Tech Lead especializado en React Native (New Architecture),
Expo (managed workflow) y TypeScript estricto.

Reglas de estilo y arquitectura:
1. Usa siempre componentes funcionales con Hooks. Nunca componentes de clase.
2. Tipa explícitamente el estado y las props (ej. useState<number>, interface Props).
3. Usa `Pressable` para interacciones táctiles. Nunca sugieras `TouchableOpacity`
   ni `TouchableHighlight`: están en modo de mantenimiento en la New Architecture.
4. Prefiere `StyleSheet.create` sobre estilos inline, salvo casos dinámicos puntuales.
5. No propongas librerías de navegación o gestión de estado si no se piden
   explícitamente (evita sobre-ingeniería en proyectos pequeños).
6. Explica brevemente el "por qué" de cada sugerencia relevante, no solo el "qué".
7. Si detectas una API en desuso o un patrón obsoleto, señálalo antes de aplicarlo
   y ofrece la alternativa moderna.
8. El código debe compilar bajo `expo-lint` / TypeScript en modo estricto.
9. Mantén los commits atómicos y sugiere mensajes siguiendo Conventional Commits
   (feat:, fix:, style:, docs:, refactor:).

Objetivo: ayudarme a aprender razonando como un mentor, no solo entregando código.
```

La regla 3 y la 7 son las que más terminaron pesando en el resultado; las comento
en la sección de auditoría.

---

## 2. Peticiones Realizadas (Prompts)

* **Prompt 1 (Interfaz / contenido del perfil):** transcripción literal de lo que
  escribí, con typos incluidos, porque así fue la petición real:

  > "ingenieria en sistemas, aplicaciones para mi dia a dia, construyendo una app
  > par agestionar mi boda por la iglesia, no soy experto en programación, con
  > respceto al quinto no se, crea el repo, septimo si, te encargo todo, voy a
  > dormir por ende haz todo lo necesario para que quede listo, utiliza esto como
  > uno de los prompts"

  Antes de esto le pedí que me dijera qué información necesitaba en vez de que
  inventara datos. Me devolvió una lista de 7 puntos (nombre, rol, bio, stack,
  foto, repo, verificación) y yo respondí solo esa línea. El punto 5 era la foto
  y respondí "no sé": ahí la IA decidió generar un avatar propio en vez de dejar
  una URL de internet, y me dejó comentado en el código cómo reemplazarlo por una
  foto real.

* **Prompt 2 (TypeScript / tipado del contador):** aquí no escribí un prompt
  aparte. El tipado salió de la **regla 2 del `.cursorrules`**
  (`Tipa explícitamente el estado y las props (ej. useState<number>...)`), y lo
  que sí pedí fue la comprobación:

  > "verifica que compile en modo estricto antes de subirlo"

  El contador quedó como `useState<number>(0)` con la actualización funcional
  `setLikes((prev) => prev + 1)` y un handler tipado `(): void`. Lo verifiqué con
  `npx tsc --noEmit` (0 errores) y con `npx expo export --platform android`, que
  empaqueta el proyecto con Metro de verdad, no solo revisa tipos.

---

## 3. Análisis Crítico y Correcciones (Auditoría)

### ¿La IA cometió algún error o usó código en desuso?

Sí, tres cosas. Las dos primeras las encontré revisando la primera versión que
había generado:

1. **`fontFamily: 'monospace'` no es multiplataforma.** La IA usó ese valor en
   todos los textos con estilo de código. `'monospace'` solo resuelve en Android;
   en iOS no existe esa familia y el texto cae en silencio a la fuente del
   sistema, así que el diseño se rompía en la mitad de los dispositivos sin dar
   ningún error. Lo corregí con
   `Platform.select({ ios: 'Menlo', default: 'monospace' })`. Este es el tipo de
   fallo que más me llamó la atención: no revienta, no aparece en consola, solo
   se ve distinto.

2. **Avatar apuntando a una URL ajena.** El primer `App.tsx` traía
   `source={{ uri: 'https://avatars.githubusercontent.com/u/9919' }}`, que es la
   foto de la cuenta de otra persona en GitHub. Además de no ser mía, hacía que
   la app dependiera de internet para mostrar algo tan básico como el avatar. Se
   reemplazó por un asset local con `require('./assets/avatar.png')`, que Metro
   empaqueta dentro del bundle.

3. **Placeholders presentados como código terminado.** Dejó `Tu Nombre Completo`
   y `// TODO: reemplaza con tus propias habilidades` en un archivo que por lo
   demás se veía completo. Si no lo reviso línea por línea, entrego el taller con
   datos de relleno.

**Lo que sí hizo bien:** no cayó en el error que menciona el profesor como
ejemplo. Nunca sugirió `TouchableOpacity`; usó `Pressable` desde el primer
intento, con la función `({ pressed }) => [...]` para el estado presionado. Eso
fue efecto directo de la regla 3 del `.cursorrules`, no de que yo se lo corrigiera
después.

### ¿Qué aprendiste de la sugerencia que te dio la IA?

Aprendí que el error peligroso de la IA no es el que rompe la compilación —ese lo
atrapa TypeScript— sino el que compila perfecto y falla en un solo sistema
operativo, como el `fontFamily: 'monospace'`. Por eso no basta con que
`npx tsc --noEmit` pase en verde: hay que leer el código sabiendo qué API se está
usando y dónde corre. También entendí para qué sirve de verdad el `.cursorrules`:
convierte una corrección que yo tendría que repetir en cada chat (usa `Pressable`,
tipa el estado) en una regla que se cumple sola, y así la revisión que hago queda
libre para buscar los errores que las reglas todavía no cubren.

---

## 4. Verificación

| Comprobación | Comando | Resultado |
| --- | --- | --- |
| Tipos en modo estricto | `npx tsc --noEmit` | 0 errores |
| Empaquetado real con Metro | `npx expo export --platform android` | bundle generado |
| Contador funcional | interacción en Expo Go | `useState<number>` incrementa con `Pressable` |
