# mi-perfil-dev 📱

App de perfil de desarrollador construida con **Expo + React Native (New Architecture) + TypeScript**,
como entregable de la Semana 1 del curso de Ecosistema Móvil Moderno.

## Concepto de diseño

Tarjeta de perfil con estética "editor de código oscuro" (paleta inspirada en VS Code Dark +
acentos verde terminal), para diferenciarse del típico layout blanco por defecto de un
proyecto Expo recién creado.

## Stack

- Expo SDK (managed workflow)
- TypeScript (strict)
- React Native New Architecture (Fabric)

## Cómo correrlo

```bash
npm install
npx expo start
```

Escanea el QR con la app **Expo Go** (Android/iOS) o presiona `i` / `a` para abrir
un simulador/emulador si lo tienes configurado.

## Estructura

```
mi-perfil-dev/
├── App.tsx          # Pantalla principal (avatar, bio, skills, contador de likes)
├── .cursorrules      # Persona/reglas dadas a la IA como "Junior Tech Lead"
├── AI-LOG.md         # Bitácora de auditoría del uso de IA
└── README.md
```

## Configuración del entorno (solución)

1. Instalar Node.js LTS.
2. Instalar Expo Go en el celular (Play Store / App Store).
3. Aplicar al [GitHub Student Developer Pack](https://education.github.com/).
4. `npx create-expo-app mi-perfil-dev --template blank-typescript`
5. Reemplazar el `App.tsx` generado por el de este repo.
6. `git init && git add . && git commit -m "feat: estructura inicial del proyecto"`
