const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Crear conexión a la base de datos
const dbPath = path.join(__dirname, '../database/todos.db');
const db = new sqlite3.Database(dbPath);

// Crear tabla si no existe
const createTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  return new Promise((resolve, reject) => {
    db.run(query, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

// Inicializar la base de datos
const initDatabase = async () => {
  try {
    await createTable();
    console.log('Base de datos SQLite inicializada correctamente');
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
  }
};

// Función para obtener todos los TODOs
const getAllTodos = () => {
  return new Promise((resolve, reject) => {
    const query = 'SELECT * FROM todos ORDER BY created_at DESC';
    db.all(query, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

// Función para obtener un TODO por ID
const getTodoById = (id) => {
  return new Promise((resolve, reject) => {
    const query = 'SELECT * FROM todos WHERE id = ?';
    db.get(query, [id], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

// Función para crear un nuevo TODO
const createTodo = (todo) => {
  return new Promise((resolve, reject) => {
    const query = `
      INSERT INTO todos (title, description, completed)
      VALUES (?, ?, ?)
    `;
    const params = [todo.title, todo.description || '', todo.completed || false];
    
    db.run(query, params, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID, ...todo });
      }
    });
  });
};

// Función para actualizar un TODO
const updateTodo = (id, todo) => {
  return new Promise((resolve, reject) => {
    const query = `
      UPDATE todos 
      SET title = ?, description = ?, completed = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const params = [todo.title, todo.description, todo.completed, id];
    
    db.run(query, params, function(err) {
      if (err) {
        reject(err);
      } else {
        if (this.changes > 0) {
          resolve({ id, ...todo });
        } else {
          reject(new Error('TODO no encontrado'));
        }
      }
    });
  });
};

// Función para eliminar un TODO
const deleteTodo = (id) => {
  return new Promise((resolve, reject) => {
    const query = 'DELETE FROM todos WHERE id = ?';
    
    db.run(query, [id], function(err) {
      if (err) {
        reject(err);
      } else {
        if (this.changes > 0) {
          resolve({ message: 'TODO eliminado correctamente' });
        } else {
          reject(new Error('TODO no encontrado'));
        }
      }
    });
  });
};

module.exports = {
  db,
  initDatabase,
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
