# mi-perfil-dev 📱

Tarjeta de perfil de desarrollador hecha con **Expo + React Native (New Architecture) + TypeScript**.
Entregable de la **Semana 1** — Ecosistema Móvil Moderno y Entorno Asistido por IA.

**Autor:** Ricardo Luis Boyacá Pérez — Ingeniería en Sistemas
**Bitácora de uso de IA:** [`AI-LOG.md`](AI-LOG.md)
**Reglas dadas a la IA:** [`.cursorrules`](.cursorrules)

---

## Concepto de diseño

En vez del layout blanco centrado que trae un proyecto Expo recién creado, la pantalla
es una **ventana de editor de código**: barra de título con los tres puntos, nombre de
archivo `perfil.tsx`, paleta oscura tipo GitHub Dark (`#0D1117` / `#161B22`) y acento
verde terminal (`#7CE38B`). Las habilidades se muestran como si fueran un array
declarado (`const stack = [ ... ];`) y el proyecto en curso como un comentario de código.

El avatar (`assets/avatar.png`) es una **ilustración generada para este proyecto**: una
silueta sobre el mismo degradado verde-azul de la paleta, con una luz de borde en verde
terminal para que combine con el resto de la tarjeta. Para usar una foto real basta con
reemplazar ese archivo; no hay que tocar el código.

## Qué incluye (requisitos del taller)

| Requisito | Dónde |
| --- | --- |
| `<Image>` con foto/avatar | `App.tsx` → `require('./assets/avatar.png')` |
| Nombre, rol y biografía | constantes `NOMBRE`, `ROL`, `BIO` |
| 3 tecnologías favoritas | `SKILLS` renderizado como badges |
| Contador con `useState<number>` + `<Pressable>` | botón "reacciones" |

## Stack

- Expo SDK 57 (managed workflow)
- React Native 0.86 — New Architecture (Fabric + TurboModules)
- React 19
- TypeScript 6 en modo `strict`

## Cómo correrlo

```bash
git clone https://github.com/rijosaer/mi-perfil-dev.git
cd mi-perfil-dev
npm install
npx expo start
```

Escanea el QR con **Expo Go** desde el celular, o presiona `a` / `i` para abrir
emulador de Android / simulador de iOS.

## Verificación

```bash
npx tsc --noEmit                  # tipos en modo estricto -> 0 errores
npx expo export --platform android  # empaqueta con Metro -> bundle OK
```

## Estructura

```
mi-perfil-dev/
├── App.tsx            # Pantalla de perfil (avatar, bio, stack, contador de likes)
├── assets/
│   └── avatar.png     # Avatar generado para el proyecto
├── .cursorrules       # Persona y reglas dadas a la IA ("Junior Tech Lead")
├── AI-LOG.md          # Bitácora de auditoría del uso de IA
├── app.json           # Configuración de Expo
└── tsconfig.json      # strict: true
```

---

## Configuración del entorno (solución paso a paso)

Lo que hice para dejar el entorno funcionando, incluidos los tropiezos:

**1. Node.js**
Instalar la versión LTS desde [nodejs.org](https://nodejs.org). Verificar con
`node -v` y `npm -v`. En este equipo: Node 24.16.0 / npm 11.13.0.

**2. Expo Go en el celular**
Descargar **Expo Go** desde Play Store o App Store. El celular y el computador
tienen que estar en la **misma red Wi-Fi** para que el QR funcione; si la red es
de universidad o tiene aislamiento de clientes, el QR no conecta y toca usar
`npx expo start --tunnel`.

**3. GitHub Student Developer Pack**
Aplicar en [education.github.com](https://education.github.com/) con el correo
institucional y el carné o certificado de matrícula. La aprobación no es
inmediata, así que conviene aplicar antes de necesitar los beneficios.

**4. Crear el proyecto**

```bash
npx create-expo-app mi-perfil-dev --template blank-typescript
cd mi-perfil-dev
npm install
```

**5. IDE asistido**
VS Code / Cursor con GitHub Copilot, y el archivo [`.cursorrules`](.cursorrules) en
la raíz del repositorio. Ese archivo es el que define el comportamiento de la IA
(usar `Pressable`, tipar el estado, no meter librerías de más) y aplica en cada
sugerencia sin tener que repetirlo.

**6. Git y GitHub**

```bash
git init
git branch -M main
git add .
git commit -m "feat: estructura inicial del proyecto Expo con TypeScript"
gh repo create mi-perfil-dev --public --source=. --push
```

> **Detalle que casi se me pasa:** si `git config user.email` tiene un correo que
> no está registrado en tu cuenta de GitHub, los commits se suben pero **no
> aparecen como tuyos** en el perfil. Se arregla configurando el correo correcto
> (o el `@users.noreply.github.com` de la cuenta) *antes* de hacer commits.
