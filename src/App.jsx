
import React, { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ProgressTracker from './components/ProgressTracker';
import Auth from './components/Auth';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!user || !token) return;

    fetch('https://taskbuddy-2n97.onrender.com/api/tasks', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) throw new Error('Failed to load tasks');
        return response.json();
      })
      .then(data => setTasks(data))
      .catch(error => alert(error.message));
  }, [user]);

  const handleLogin = (loggedInUser) => {
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const addTask = async (newTask) => {
    const response = await fetch('https://taskbuddy-2n97.onrender.com/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(newTask)
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Could not add task');
      return;
    }

    setTasks([...tasks, data]);
  };

  const deleteTask = async (id) => {
    const response = await fetch(`https://taskbuddy-2n97.onrender.com/api/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      alert('Could not delete task');
      return;
    }

    setTasks(tasks.filter(task => task._id !== id));
  };

  const editTask = async (id, newName) => {
    const response = await fetch(`https://taskbuddy-2n97.onrender.com/api/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name: newName })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Could not edit task');
      return;
    }

    setTasks(tasks.map(task => task._id === id ? data : task));
  };

  const toggleTask = async (id) => {
    const task = tasks.find(task => task._id === id);

    const response = await fetch(`https://taskbuddy-2n97.onrender.com/api/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ completed: !task.completed })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Could not update task');
      return;
    }

    setTasks(tasks.map(task => task._id === id ? data : task));
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setTasks([]);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <div className="dashboard-header">
        <div>
          <h1>TaskBuddy</h1>
          <p>Welcome, {user.name}!</p>
        </div>

        <button onClick={logout}>Logout</button>
      </div>

      <TaskForm onAddTask={addTask} />

      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
        onEdit={editTask}
      />

      <ProgressTracker tasks={tasks} />
    </div>
  );
}

export default App;
