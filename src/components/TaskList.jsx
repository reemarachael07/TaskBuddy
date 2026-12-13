
import React, { useState } from 'react';

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="task-list">

      <h2>Task List</h2>

      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        filteredTasks.map((task) => (
          <div key={task._id} className="task-item">

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task._id)}
            />

            <span
              style={{
                textDecoration: task.completed
                  ? 'line-through'
                  : 'none'
              }}
            >
              {task.name}
            </span>

            <span>{task.priority}</span>

            <span>{task.category}</span>

            <button
              onClick={() => {
                const newName = prompt('Edit task:', task.name);

                if (newName && newName.trim() !== '') {
                  onEdit(task._id, newName.trim());
                }
              }}
            >
              Edit
            </button>

            <button onClick={() => onDelete(task._id)}>
              Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default TaskList;
