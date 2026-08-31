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

* **Prompt 3 (error en el dispositivo):** al escanear el QR con Expo Go, el
  celular mostró una pantalla azul con `Uncaught Error: java.lang.Exception:
  Incompatible SDK version`. Le mandé la captura con el texto:

  > "me marca esto la app"

  La IA revisó los logs del servidor Metro y recomendó actualizar Expo Go desde
  la Play Store. **Lo hice y el error volvió a aparecer igual.**

* **Prompt 4 (auditoría de la propia recomendación):** aquí es donde le exigí
  que dejara de suponer. Transcripción literal:

  > "volvió a ocurrir el error, identifica el porque esa version genera
  > conflicto, de que otra forma es posible validar el error y dada la
  > recomendación que diste como se presenta el mismo error ya se debe hacer una
  > segunda validación"

  Ese prompt fue el que destrabó el problema, porque obligó a separar tres cosas
  que la IA había mezclado: la causa técnica, las formas de comprobarla, y el
  dato que nunca se midió.

* **Prompt 5 (ejecución):** después de instalar el APK oficial:

  > "ejecutalo que ya descargo al version actualizada"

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

4. **Recomendó una solución sin verificar el dato que la sustentaba.** Este fue
   el error más grave de toda la sesión, y no estaba en el código sino en el
   razonamiento. Al ver `Incompatible SDK version`, la IA leyó los logs de Metro
   —que decían *"Download the latest version of Expo Go from the Play Store"*— y
   me mandó a actualizar desde la Play Store. **Nunca preguntó qué versión de
   Expo Go tenía instalada.** Actualicé, el error siguió igual, y solo cuando se
   lo reclamé midió el dato que faltaba: mi Expo Go era **54.0.8** y el proyecto
   exigía **57.0.9**. La Play Store no me estaba entregando la versión nueva, así
   que el consejo era correcto en teoría e inútil en la práctica.

   La causa técnica, ya con datos: Expo Go no es un intérprete genérico, es un
   binario Android precompilado que trae **una sola** versión del runtime nativo
   (para el SDK 57, React Native 0.86.3 con sus TurboModules y Fabric). Mi
   servidor le entrega un manifiesto que declara `"runtimeVersion":
   "exposdk:57.0.0"`; Expo Go compara ese valor contra el SDK que lleva compilado
   y, si no coinciden, **rechaza antes de descargar el bundle**. Por eso el error
   aparece instantáneo y como `java.lang.Exception`: viene de la capa Java de
   Android, no de mi JavaScript. Mi código nunca llegó a ejecutarse.

   **La solución real fue saltarse la Play Store** e instalar el APK oficial de
   Expo Go 57.0.9 desde los releases de GitHub del propio equipo de Expo:
   `https://github.com/expo/expo-go-releases/releases/download/Expo-Go-57.0.9/Expo-Go-57.0.9.apk`
   (208 MB, hay que permitir "instalar de fuentes desconocidas"). Con esa versión
   la app abrió sin problema.

5. **Reportó un bug de maquetación que no existía.** Para mostrarme cómo se veía
   la app, la IA exportó el proyecto a web y le tomó un screenshot. La tarjeta
   salía cortada por la derecha, lo interpretó como un fallo de layout y aplicó
   dos correcciones al `App.tsx` (ancho numérico con `useWindowDimensions`, ancho
   explícito en el contenedor). Ninguna cambió nada. Al medir con una página
   mínima descubrió la causa real: el flag `--window-size` del navegador headless
   tiene un mínimo de ~492 px, así que la página se maquetaba a 492 mientras la
   captura recortaba a 412. **El bug era de la herramienta de captura, no de la
   app.** Los dos cambios se revirtieron con `git checkout -- App.tsx` y el
   código quedó como estaba.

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

Pero la lección más útil salió de los hallazgos 4 y 5, y no es sobre código: **la
IA tiende a diagnosticar con lo primero que lee y a presentarlo con la misma
seguridad que un dato medido.** En el caso de Expo Go copió la recomendación que
salía en el log sin comprobar mi versión instalada; en el del layout dio por
hecho que un screenshot cortado era un bug de la app y hasta cambió código por
algo que nunca estuvo roto. Las dos veces el desbloqueo vino de lo mismo:
**exigirle una segunda validación con un dato nuevo**, no repetir la pregunta.
Un log que dice "actualiza la app" responde *qué* hacer, pero no confirma que
hacerlo vaya a funcionar; eso solo lo dice medir el estado real (qué versión hay
instalada, qué ancho tiene realmente el viewport). Como estudiante mi trabajo no
es solo revisar el código que me entrega, sino **preguntarle en qué evidencia se
apoya cada afirmación** — y desconfiar cuando la respuesta es "lo decía el
mensaje de error".

---

## 4. Verificación

| Comprobación | Comando / método | Resultado |
| --- | --- | --- |
| Tipos en modo estricto | `npx tsc --noEmit` | 0 errores |
| Empaquetado real con Metro | `npx expo export --platform android` | bundle generado (579 módulos) |
| SDK que exige el proyecto | `curl -H "expo-platform: android" http://<ip>:8081/` | `"runtimeVersion": "exposdk:57.0.0"` |
| Versión de Expo Go requerida | `curl https://api.expo.dev/v2/versions/latest` | SDK 57.0.0 → Expo Go Android **57.0.9** |
| Versión de Expo Go instalada | Ajustes → Apps → Expo Go → Versión | **54.0.8** (la causa del fallo) |
| App corriendo en dispositivo | Expo Go 57.0.9 desde APK oficial | abre y renderiza el perfil |
| Contador funcional | interacción en Expo Go | `useState<number>` incrementa con `Pressable` |

> **Nota sobre las validaciones cruzadas:** las tres primeras filas comprueban el
> lado del PC y las tres siguientes el lado del teléfono. El error solo se explicó
> cuando se compararon las dos columnas: el servidor pedía 57.0.9 y el dispositivo
> tenía 54.0.8. Validar un solo lado no habría bastado.
