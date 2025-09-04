# API REST de TODOs con Node.js, Express y SQLite

Una API REST completa para manejar una lista de TODOs usando Node.js, Express y SQLite como base de datos.

## Características

- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ Base de datos SQLite
- ✅ Validación de datos
- ✅ Manejo de errores
- ✅ Middleware de seguridad (Helmet, CORS)
- ✅ Logging con Morgan
- ✅ Respuestas JSON estructuradas

## Instalación

1. Clona o descarga este proyecto
2. Instala las dependencias:
```bash
npm install
```

## Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor se ejecutará en `http://localhost:3000`

## Endpoints de la API

### Base URL
```
http://localhost:3000/api/todos
```

### Endpoints disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/todos` | Obtener todos los TODOs |
| GET | `/api/todos/:id` | Obtener un TODO específico |
| POST | `/api/todos` | Crear un nuevo TODO |
| PUT | `/api/todos/:id` | Actualizar un TODO |
| DELETE | `/api/todos/:id` | Eliminar un TODO |

## Estructura de datos

### TODO Object
```json
{
  "id": 1,
  "title": "Título del TODO",
  "description": "Descripción opcional",
  "completed": false,
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

## Ejemplos de uso

### Crear un TODO
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Comprar leche",
    "description": "Comprar leche deslactosada",
    "completed": false
  }'
```

### Obtener todos los TODOs
```bash
curl http://localhost:3000/api/todos
```

### Obtener un TODO específico
```bash
curl http://localhost:3000/api/todos/1
```

### Actualizar un TODO
```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Comprar leche",
    "description": "Comprar leche deslactosada",
    "completed": true
  }'
```

### Eliminar un TODO
```bash
curl -X DELETE http://localhost:3000/api/todos/1
```

## Respuestas de la API

### Respuesta exitosa
```json
{
  "success": true,
  "data": [...],
  "message": "Mensaje opcional"
}
```

### Respuesta de error
```json
{
  "success": false,
  "error": "Descripción del error"
}
```

## Estructura del proyecto

```
api-nodejs/
├── database/
│   └── database.js      # Configuración y operaciones de SQLite
├── routes/
│   └── todos.js         # Rutas de la API
├── server.js            # Servidor principal
├── package.json         # Dependencias y scripts
└── README.md           # Este archivo
```

## Base de datos

La aplicación usa SQLite como base de datos. El archivo de base de datos se crea automáticamente en `database/todos.db` cuando se ejecuta la aplicación por primera vez.

### Tabla `todos`
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `title`: TEXT NOT NULL
- `description`: TEXT
- `completed`: BOOLEAN DEFAULT 0
- `created_at`: DATETIME DEFAULT CURRENT_TIMESTAMP
- `updated_at`: DATETIME DEFAULT CURRENT_TIMESTAMP

## Dependencias

- **express**: Framework web para Node.js
- **sqlite3**: Driver para SQLite
- **cors**: Middleware para CORS
- **helmet**: Middleware de seguridad
- **morgan**: Middleware de logging
- **nodemon**: Herramienta de desarrollo (dev dependency)
