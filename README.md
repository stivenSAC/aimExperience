# AimXperience - Entrenador de Puntería

Un entrenador de puntería interactivo y responsivo creado con Next.js, React, TypeScript, Tailwind CSS y Framer Motion.

## 🎯 Características

- **Entrenamiento Progresivo**: La dificultad aumenta automáticamente cada 10 segundos
- **Tipos de Objetivos**:
  - 🔹 **Normal**: Objetivo básico (+1 punto)
  - ✦ **Explosivo**: Se divide en 4 mini objetivos (+5 puntos)
  - ↓ **Lluvia**: Genera 5 objetivos que caen (+3 puntos)
- **Efectos Visuales**: Animaciones fluidas con Framer Motion y efectos de partículas
- **Sistema de Puntuación**: Guarda tu mejor récord en localStorage
- **Diseño Responsivo**: Funciona perfectamente en desktop y móvil

## 🚀 Tecnologías Utilizadas

- **Next.js 15**: Framework de React con App Router
- **React 19**: Biblioteca de interfaz de usuario
- **TypeScript**: Tipado estático para JavaScript
- **Tailwind CSS**: Framework de CSS utilitario
- **Framer Motion**: Biblioteca de animaciones para React
- **GSAP**: Animaciones avanzadas (preparado para futuras mejoras)

## 🎮 Cómo Jugar

1. Haz clic en "Comenzar Entrenamiento" en la pantalla de inicio
2. Apunta y haz clic en los objetivos que aparecen en pantalla
3. Diferentes tipos de objetivos otorgan diferentes puntuaciones:
   - Objetivos normales (azul): +1 punto
   - Objetivos explosivos (amarillo): +5 puntos, se dividen en 4 mini objetivos
   - Objetivos lluvia (verde): +3 puntos, generan 5 objetivos que caen
4. La dificultad aumenta progresivamente con más objetivos y mayor velocidad
5. El juego dura 60 segundos
6. ¡Intenta superar tu mejor récord!

## 🛠️ Instalación y Desarrollo

```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 📱 Características Técnicas

- **SSR/SSG**: Renderizado del lado del servidor con Next.js
- **Animaciones Optimizadas**: Uso de Framer Motion para animaciones fluidas
- **Gestión de Estado**: React Hooks para manejo de estado local
- **Persistencia**: LocalStorage para guardar récords
- **Responsive Design**: Adaptado para todos los tamaños de pantalla
- **TypeScript**: Código completamente tipado para mejor mantenibilidad

## 🎨 Paleta de Colores

- **Fondo**: Degradados de azul oscuro a púrpura (#0F172A, #1E293B)
- **Objetivos Normales**: Cian brillante (#38BDF8)
- **Objetivos Explosivos**: Amarillo neón (#FACC15)
- **Objetivos Lluvia**: Verde esmeralda (#10B981)
- **Efectos**: Partículas y brillos con opacidad variable

## 🔮 Futuras Mejoras

- [ ] Efectos de sonido con use-sound
- [ ] Más tipos de objetivos y power-ups
- [ ] Sistema de niveles y logros
- [ ] Modo multijugador
- [ ] Estadísticas detalladas de rendimiento
- [ ] Temas personalizables

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.