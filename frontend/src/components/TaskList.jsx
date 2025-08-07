// frontend/src/components/TaskList.jsx  <-- N'OUBLIE PAS DE LE RENOMMER EN .jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Utilise la variable d'environnement de Vite
// En production sur Azure, la base URL sera la même que l'URL du frontend.
const API_URL =
    import.meta.env.VITE_APP_API_BASE_URL || '/api/tasks';

function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async() => {
        try {
            const response = await axios.get(API_URL);
            setTasks(response.data);
        } catch (error) {
            console.error('Erreur lors de la récupération des tâches :', error);
        }
    };

    const addTask = async(e) => {
        e.preventDefault();
        try {
            const response = await axios.post(API_URL, {
                title: newTaskTitle,
                description: newTaskDescription,
            });
            setTasks([...tasks, response.data]);
            setNewTaskTitle('');
            setNewTaskDescription('');
        } catch (error) {
            console.error('Erreur lors de l\'ajout de la tâche :', error);
        }
    };

    const updateTaskStatus = async(id, completed) => {
        try {
            const response = await axios.patch(`${API_URL}/${id}`, { completed: !completed });
            setTasks(tasks.map(task =>
                task._id === id ? response.data : task
            ));
        } catch (error) {
            console.error('Erreur lors de la mise à jour du statut de la tâche :', error);
        }
    };

    const deleteTask = async(id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            setTasks(tasks.filter(task => task._id !== id));
        } catch (error) {
            console.error('Erreur lors de la suppression de la tâche :', error);
        }
    };

    return (
        <div> {/* CORRECT: Balise div ouverte sur la même ligne */}
            <h1>Liste de Tâches MERN</h1>
            <form onSubmit={addTask}> {/* CORRECT: Pas d'espaces ou retours à la ligne */}
                <input
                    type="text"
                    placeholder="Titre de la tâche"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Description de la tâche (Optionnel)"
                    value={newTaskDescription}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                />
                <button type="submit">Ajouter Tâche</button>
            </form>
            <h2>Mes Tâches</h2>
            <ul>
                {tasks.map(task => (
                    <li
                        key={task._id}
                        style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
                    >
                        {task.title} - {task.description}
                        <button onClick={() => updateTaskStatus(task._id, task.completed)}>
                            {task.completed ? 'Marquer Incomplète' : 'Marquer Complète'}
                        </button>
                        <button onClick={() => deleteTask(task._id)}>Supprimer</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskList;