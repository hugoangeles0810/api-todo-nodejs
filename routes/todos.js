const express = require('express');
const router = express.Router();
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
} = require('../database/database');

// GET /api/todos - Obtener todos los TODOs
router.get('/', async (req, res) => {
  try {
    const todos = await getAllTodos();
    res.json({
      success: true,
      data: todos,
      count: todos.length
    });
  } catch (error) {
    console.error('Error al obtener TODOs:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

// GET /api/todos/:id - Obtener un TODO específico
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'ID inválido'
      });
    }

    const todo = await getTodoById(id);
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'TODO no encontrado'
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Error al obtener TODO:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

// POST /api/todos - Crear un nuevo TODO
router.post('/', async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    // Validación básica
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'El título es requerido'
      });
    }

    const newTodo = {
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: completed || false
    };

    const createdTodo = await createTodo(newTodo);
    res.status(201).json({
      success: true,
      data: createdTodo,
      message: 'TODO creado correctamente'
    });
  } catch (error) {
    console.error('Error al crear TODO:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

// PUT /api/todos/:id - Actualizar un TODO
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'ID inválido'
      });
    }

    const { title, description, completed } = req.body;

    // Validación básica
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'El título es requerido'
      });
    }

    const updatedTodo = {
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: completed !== undefined ? completed : false
    };

    const result = await updateTodo(id, updatedTodo);
    res.json({
      success: true,
      data: result,
      message: 'TODO actualizado correctamente'
    });
  } catch (error) {
    console.error('Error al actualizar TODO:', error);
    if (error.message === 'TODO no encontrado') {
      return res.status(404).json({
        success: false,
        error: 'TODO no encontrado'
      });
    }
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

// DELETE /api/todos/:id - Eliminar un TODO
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'ID inválido'
      });
    }

    const result = await deleteTodo(id);
    res.json({
      success: true,
      message: result.message
    });
  } catch (error) {
    console.error('Error al eliminar TODO:', error);
    if (error.message === 'TODO no encontrado') {
      return res.status(404).json({
        success: false,
        error: 'TODO no encontrado'
      });
    }
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    });
  }
});

module.exports = router;
