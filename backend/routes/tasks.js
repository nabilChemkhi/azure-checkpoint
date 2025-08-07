// backend/routes/tasks.js
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Middleware pour obtenir une tâche par son ID (utilisé dans les routes)
async function getTask(req, res, next) {
    let task;
    try {
        task = await Task.findById(req.params.id);
        if (task == null) {
            return res.status(404).json({ message: 'Impossible de trouver la tâche' });
        }
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
    res.task = task;
    next(); // Passe au middleware/route suivant
}

// GET toutes les tâches
router.get('/', async(req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST une nouvelle tâche
router.post('/', async(req, res) => {
    const task = new Task({
        title: req.body.title,
        description: req.body.description
    });
    try {
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET une seule tâche
router.get('/:id', getTask, (req, res) => {
    res.json(res.task);
});

// UPDATE une tâche
router.patch('/:id', getTask, async(req, res) => {
    if (req.body.title != null) {
        res.task.title = req.body.title;
    }
    if (req.body.description != null) {
        res.task.description = req.body.description;
    }
    if (req.body.completed != null) {
        res.task.completed = req.body.completed;
    }
    try {
        const updatedTask = await res.task.save();
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE une tâche
router.delete('/:id', getTask, async(req, res) => {
    try {
        await res.task.deleteOne(); // Utiliser deleteOne()
        res.json({ message: 'Tâche supprimée' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;