# RedSocial - Rutas en React

Proyecto de ejemplo para la tarea de rutas en React.js.

## Rutas creadas

- `/` → Página de inicio
- `/explore` → Página pública de explorar
- `/profile` → Página protegida (ruta restringida)
- `/login` → Página para iniciar sesión y acceder al perfil
- `*` → Página 404 para rutas no válidas

## Cómo ejecutar

1. Abrir terminal en `Rutas_RedSocial`
2. Ejecutar `npm install`
3. Ejecutar `npm run dev`
4. Abrir `http://localhost:5173`

## Notas

- `Home` usa el contenido descargado de la plantilla de RedSocial.
- La aplicación incluye el estilo W3.CSS y el template convertido a React.
- `ProtectedRoute` usa `localStorage` para simular un inicio de sesión.
- Si intentas entrar a `/profile` sin iniciar sesión, redirige a `/login`.
