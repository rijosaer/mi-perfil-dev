# 🤖 Bitácora de Auditoría de IA (AI-LOG) - Semana 1

**Estudiante:** [Tu Nombre Completo]
**Fecha:** [Fecha de realización]

---

## 1. Prompt de Configuración Utilizado

> Actúa como un Junior Tech Lead especializado en React Native (New Architecture),
> Expo (managed workflow) y TypeScript estricto. Usa siempre componentes funcionales
> con Hooks, tipa explícitamente el estado y las props, usa `Pressable` en lugar de
> `TouchableOpacity`, prefiere `StyleSheet.create`, y explica el "por qué" de cada
> sugerencia relevante. (Ver archivo `.cursorrules` completo en el repositorio).

---

## 2. Peticiones Realizadas (Prompts)

* **Prompt 1 (Interfaz):** "Ayúdame a diseñar la pantalla de perfil (`App.tsx`) con
  un concepto visual propio, no la plantilla blanca por defecto de Expo. Quiero avatar,
  nombre, biografía, una lista de habilidades como badges y un contador de reacciones."
* **Prompt 2 (TypeScript):** "Tipa explícitamente el estado del contador de likes con
  `useState<number>` y revisa que todo el componente compile en modo estricto de TypeScript."

*(Edita estos dos prompts con la redacción exacta que tú usaste en tu propia sesión.)*

---

## 3. Análisis Crítico y Correcciones (Auditoría)

* **¿La IA cometió algún error o usó código en desuso?**
  [Ejemplo: "La primera sugerencia usaba `TouchableOpacity`; según la regla del
  `.cursorrules`, ese componente está en modo mantenimiento en la New Architecture,
  así que pedí que se reemplazara por `Pressable` con estado `pressed` para el
  feedback visual del botón."]

* **¿Qué aprendiste de la sugerencia que te dio la IA?**
  [Ejemplo: "Aprendí que tipar el estado con genéricos (`useState<number>`) evita
  errores silenciosos si más adelante alguien intenta pasar un string al contador,
  y que separar los estilos con `StyleSheet.create` mejora el rendimiento frente
  a estilos inline."]

---
