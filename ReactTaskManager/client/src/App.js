import React, { useState, useEffect } from 'react';
import './styles.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    useEffect(() => {
        fetch('/api/tasks')
            .then(res => res.json())
            .then(data => setTasks(data));
    }, []);

    const addTask = () => {
        fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: newTask })
        }).then(() => {
            setNewTask('');
            window.location.reload();
        });
    };

    return (
        <div className="container mt-5">
            <h1>Task Manager</h1>
            <div className="input-group mb-3">
                <input type="text" className="form-control" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add task" />
                <button className="btn btn-primary" onClick={addTask}>Add</button>
            </div>
            <ul className="list-group">
                {tasks.map(task => (
                    <li key={task.id} className="list-group-item">{task.text}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;