# Sistema de Notas

Aplicación web local para que un profesor gestione información de clases desde su computador. El proyecto está pensado para funcionar de forma local y, a futuro, poder llevarse en un pendrive con una experiencia simple de uso.

## ¿Qué hace este proyecto?

Actualmente incluye:

- **Libro de clases (`frontend/clases.html`)**: registro y listado de estudiantes (conectado al backend y guardado en SQLite).
- **Libro de notas (`frontend/notas.html`)**: vista tipo matriz de calificaciones (maqueta visual, pendiente de conexión a datos reales).
- **Calendario de evaluaciones (`frontend/horarios.html`)**: interfaz para agendar evaluaciones (actualmente funciona en pantalla, pendiente de persistencia completa desde frontend).

## Tecnologías

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js + Express
- **Base de datos:** SQLite (`sqlite3`)

## Estructura del proyecto

```text
sistema-notas/
├── index.html                # Redirige al frontend
├── frontend/
│   ├── clases.html           # Libro de clases
│   ├── notas.html            # Libro de notas (vista matriz)
│   ├── horarios.html         # Calendario de evaluaciones
│   └── css/
│       └── styles.css
└── backend/
    ├── index.js              # Servidor Express (puerto 4000)
    ├── database.js           # Conexión e inicialización de SQLite
    ├── routes/
    │   ├── estudiantes.js    # API de estudiantes
    │   └── evaluaciones.js   # API de evaluaciones
    └── package.json
```

## Requisitos

- [Node.js](https://nodejs.org/) (recomendado LTS)
- npm (incluido con Node.js)

## Cómo ejecutar en local

1. Abrir una terminal en la carpeta del backend:

   ```bash
   cd backend
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Iniciar el servidor:

   ```bash
   node index.js
   ```

4. Abrir en el navegador:

   - `http://localhost:4000` (si más adelante se sirve el frontend desde el backend), o
   - abrir `index.html` / `frontend/clases.html` directamente.

> Nota: actualmente el frontend consume la API en `http://localhost:4000`, por lo que el backend debe estar encendido.

## API disponible (actual)

- `GET /api/estudiantes` → Lista estudiantes
- `POST /api/estudiantes` → Crea un estudiante
- `GET /api/evaluaciones` → Lista evaluaciones
- `POST /api/evaluaciones` → Crea una evaluación

## Próximas mejoras

- Hacer la aplicación portable para pendrive (inicio con doble clic, sin configuración manual).
- Conectar completamente el módulo de notas y evaluaciones a la base de datos.
- Unificar frontend y backend para una ejecución más simple.
- Mejorar validaciones y manejo de errores.
- Agregar exportación de datos.

## Objetivo

Proyecto personal de práctica y portafolio, orientado a resolver una necesidad real: llevar el control de clases y notas de forma local y sencilla.
