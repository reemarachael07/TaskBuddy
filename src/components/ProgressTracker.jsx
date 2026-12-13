
import React from 'react';

function ProgressTracker({ tasks }) {

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="progress-tracker">

      <h2>Progress Tracker</h2>

      <p>Total Tasks: {totalTasks}</p>

      <p>Completed Tasks: {completedTasks}</p>

      <p>Remaining Tasks: {totalTasks - completedTasks}</p>

      <h3>{progress}% Completed</h3>

      <progress value={progress} max="100"></progress>

    </div>
  );
}

export default ProgressTracker;
