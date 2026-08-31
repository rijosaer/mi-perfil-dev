# 🤖 Bitácora de Auditoría de IA (AI-LOG) - Semana 1

**Estudiante:** Ricardo Luis Boyacá Pérez
**Fecha:** 30-08-2026

---

## 1. Prompt de Configuración Utilizado

> Actúa como un Junior Tech Lead especializado en React Native (New Architecture),
> Expo (managed workflow) y TypeScript estricto. Usa siempre componentes funcionales
> con Hooks, tipa explícitamente el estado y las props, usa `Pressable` en lugar de
> `TouchableOpacity`, prefiere `StyleSheet.create`, y explica el "por qué" de cada
> sugerencia relevante. (Ver archivo `.cursorrules` completo en el repositorio).

---

## 2. Peticiones Realizadas (Prompts)

* **Prompt 1 (Interfaz):** "Tenemos que hacer esto [taller de la Semana 1], ¿qué skill
  me recomiendas para que todo sea diferente, innovador y que no parezca tanta IA?
  Explícamelo en visual para que me hagas todo."
* **Prompt 2 (Entrega completa):** "Dame todo el prompt para solo revisar y ya" y
  luego "Dámelo completo con todo lo que dice el profesor, la documentación, la skill,
  todo lo que yo solo necesite revisar. Si tiene que pedir acceso a git también, hacer
  los pull que necesite, todo al respecto."

---

## 3. Análisis Crítico y Correcciones (Auditoría)

* **¿La IA cometió algún error o usó código en desuso?**
  El proyecto se generó con el comando oficial `create-expo-app --template blank-typescript`,
  cuyo `App.tsx` de plantilla es genérico (fondo blanco, texto centrado). La IA lo reemplazó
  por un diseño propio (tarjeta estilo editor de código oscuro) y aplicó desde el inicio la
  regla del `.cursorrules` de usar `Pressable` en vez de `TouchableOpacity`, evitando ese
  error común que menciona el profesor como ejemplo, en lugar de cometerlo y corregirlo después.

* **¿Qué aprendiste de la sugerencia que te dio la IA?**
  Que la diferencia entre una app que "se ve hecha con IA" y una que no, no está en el
  código en sí sino en tener un concepto de diseño definido antes de escribir estilos
  (paleta, tipografía, jerarquía visual), y que un archivo `.cursorrules` funciona como
  una lista de reglas que la IA respeta de forma consistente en cada sugerencia, en vez
  de tener que corregirla repetidamente por los mismos errores.

---
