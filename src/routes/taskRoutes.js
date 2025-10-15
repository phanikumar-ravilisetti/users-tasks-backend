// routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');
const validateTask = require('../middleware/validateTask');
const authenticationMiddleware = require('../middleware/authenticationMiddleware'); // for token validation

// Get all tasks (protected route)
router.get('/', authenticationMiddleware, getTasks);

// Create a new task (protected + validation)
router.post('/', authenticationMiddleware, validateTask, createTask);

// Update a task (protected)
router.put('/:id', authenticationMiddleware, updateTask);

// Delete a task (protected)
router.delete('/:id', authenticationMiddleware, deleteTask);

module.exports = router;
