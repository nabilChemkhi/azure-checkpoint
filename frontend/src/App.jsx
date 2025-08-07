// frontend/src/App.js
import React from 'react';
import TaskList from './components/TaskList.jsx'; // <-- CHANGE ICI
import './index.css';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <TaskList />
            </header>
        </div>
    );
}

export default App;