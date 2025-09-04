const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const todoRoutes = require('./routes/todos');
const { initDatabase } = require('./database/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Seguridad
app.use(cors()); // CORS
app.use(morgan('combined')); // Logging
app.use(express.json()); // Parse JSON
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded

// Rutas
app.use('/api/todos', todoRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: 'API REST de TODOs funcionando correctamente',
    endpoints: {
      'GET /api/todos': 'Obtener todos los TODOs',
      'POST /api/todos': 'Crear un nuevo TODO',
      'GET /api/todos/:id': 'Obtener un TODO específico',
      'PUT /api/todos/:id': 'Actualizar un TODO',
      'DELETE /api/todos/:id': 'Eliminar un TODO'
    }
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Algo salió mal en el servidor',
    message: err.message
  });
});

// Ruta no encontrada
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada'
  });
});

app.listen(PORT, async () => {
  // Inicializar la base de datos
  await initDatabase();
  
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`API disponible en http://localhost:${PORT}/api/todos`);
});
