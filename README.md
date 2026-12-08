# QuizGuard

Practica 682 preguntas de ciberseguridad y redes desde el celular, incluso sin internet.

**Demo:** https://quizguard-es.vercel.app

Cursos: Network Security, Criptografía Aplicada, Seguridad de Redes Inalámbricas, FortiGate Infraestructura y FortiGate Security.

- Respuesta inmediata con la explicación de cada pregunta
- Fases por curso o el curso completo, con opción de mezclar el orden
- Guarda la práctica en curso para continuarla después
- Tema claro (por defecto) y oscuro
- Botón "atrás" del celular integrado: durante la práctica pregunta antes de salir

## Desarrollo

Requiere Node 20 o superior.

```bash
npm install
npm run dev       # servidor local en http://localhost:5173
npm run build     # versión final en dist/
npm run preview   # sirve dist/ para probarla (incluye el modo sin conexión)
npm run check     # linter + formato
npm run format    # formatea el código con Prettier
```

## Publicar en Vercel

1. Sube este proyecto a un repositorio de GitHub:
   ```bash
   git remote add origin https://github.com/devjhoncutipa-code/quizguard-es.git
   git push -u origin main
   ```
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio. Vercel detecta Vite y usa la configuración de `vercel.json`; no hay que cambiar nada.
3. Abre el enlace en el celular **una vez con internet**. Desde ahí funciona sin conexión.
   - Android: botón **Instalar** arriba a la derecha.
   - iPhone (Safari): Compartir → **Añadir a pantalla de inicio**.

Cada `git push` a `main` publica una nueva versión; la app instalada se actualiza sola la próxima vez que se abra con internet.

## Estructura

```
src/
├── App.jsx            Navegación entre pantallas (integrada con el historial del navegador)
├── main.jsx           Punto de entrada
├── index.css          Tailwind, fuente y estilos base
├── screens/           Una pantalla por archivo
│   ├── Home.jsx       Lista de cursos y "Continuar práctica"
│   ├── Course.jsx     Fases de un curso
│   ├── Quiz.jsx       Preguntas, respuestas y explicación
│   ├── Finished.jsx   Fin de la práctica: reintentar, menú o salir
│   └── Goodbye.jsx    Pantalla al salir
├── components/ui.jsx  Botones, interruptor, diálogo, logo…
├── lib/
│   ├── courses.js     Datos de cursos, colores e íconos
│   ├── storage.js     Todo lo que se guarda en el dispositivo
│   ├── useTheme.js    Tema claro / oscuro
│   └── useInstall.js  Botón "Instalar app"
└── data/courses.json  Las preguntas
public/                Logo, íconos de la app y favicon
```

### Formato de las preguntas (`src/data/courses.json`)

```json
{ "q": "Enunciado", "o": ["Opción A", "Opción B", "…"], "a": [1], "e": "Explicación o null" }
```

`a` son los índices de las respuestas correctas (desde 0); si hay más de una, la pregunta pide elegir varias.

## Tecnologías

React 19, Vite, Tailwind CSS 4, Motion, Lucide, canvas-confetti y vite-plugin-pwa (Workbox).
