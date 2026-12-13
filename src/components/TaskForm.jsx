
import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === '') {
      alert('Please enter a task');
      return;
    }

    onAddTask({
      id: Date.now(),
      name: task,
      priority: priority,
      category: category,
      completed: false
    });

    setTask('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">

      <input
        type="text"
        placeholder="Enter a new task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="submit">Add Task</button>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
      </select>
    </form>
  );
}

export default TaskForm;
