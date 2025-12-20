import React, { useState, useEffect } from 'react';
import './ProgressTracker.css';

const ProgressTracker = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ 
    name: '', 
    difficulty: 'medium',
    completion: 0 
  });
  const [editingId, setEditingId] = useState(null);

  // Calculate overall progress
  const calculateOverallProgress = () => {
    const weights = { easy: 1, medium: 2, hard: 3 };
    let totalWeightedProgress = 0;
    let totalWeights = 0;

    tasks.forEach(task => {
      const weight = weights[task.difficulty];
      totalWeightedProgress += (task.completion / 100) * weight;
      totalWeights += weight;
    });

    return totalWeights > 0 
      ? Math.min(100, Math.round((totalWeightedProgress / totalWeights) * 100))
      : 0;
  };

  const overallProgress = calculateOverallProgress();

  // Handle completion change for a task
  const handleCompletionChange = (id, value) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { ...task, completion: parseInt(value, 10) }
        : task
    ));
  };

  // Add new task
  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.name.trim()) return;

    if (editingId !== null) {
      // Update existing task
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? { 
                ...task, 
                name: newTask.name, 
                difficulty: newTask.difficulty,
                completion: newTask.completion || 0
              }
            : task
        )
      );
      setEditingId(null);
    } else {
      // Add new task
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          name: newTask.name,
          difficulty: newTask.difficulty,
          completion: newTask.completion || 0,
        },
      ]);
    }
    setNewTask({ name: '', difficulty: 'medium', completion: 0 });
  };

  // Edit task
  const editTask = (task) => {
    setNewTask({ 
      name: task.name, 
      difficulty: task.difficulty,
      completion: task.completion 
    });
    setEditingId(task.id);
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setNewTask({ name: '', difficulty: 'medium' });
    }
  };

  // Get difficulty badge class and color
  const getDifficultyClass = (difficulty) => {
    const classes = {
      easy: 'difficulty-easy',
      medium: 'difficulty-medium',
      hard: 'difficulty-hard',
    };
    return classes[difficulty] || '';
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: '#4ade80',
      medium: '#facc15',
      hard: '#f87171',
    };
    return colors[difficulty] || '#94a3b8';
  };


  return (
    <div className="progress-tracker">
      <div className="section-header">
        <h2 className="section-title">Progress Tracker</h2>
      </div>
      
      {/* Overall Progress Bar */}
      <div className="progress-container">
        <div className="progress-labels">
          <span>Overall Progress</span>
          <span>{overallProgress}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${overallProgress}%` }}
            role="progressbar"
            aria-valuenow={overallProgress}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuetext={`${overallProgress}% complete`}
          >
            <div className="progress-knob"></div>
          </div>
        </div>
      </div>

      {/* Add/Edit Task Form */}
      <form onSubmit={addTask} className="task-form">
        <div className="form-group">
          <input
            type="text"
            value={newTask.name}
            onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
            placeholder="Enter task name"
            className="task-input"
            aria-label="Task name"
            required
          />
          <select
            value={newTask.difficulty}
            onChange={(e) =>
              setNewTask({ ...newTask, difficulty: e.target.value })
            }
            className="difficulty-select"
            aria-label="Task difficulty"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          {editingId !== null && (
            <div className="completion-slider-container">
              <input
                type="range"
                min="0"
                max="100"
                value={newTask.completion}
                onChange={(e) => 
                  setNewTask({ ...newTask, completion: parseInt(e.target.value, 10) })
                }
                className="completion-slider"
                aria-label="Task completion"
              />
              <span className="completion-value">{newTask.completion}%</span>
            </div>
          )}
          <button type="submit" className="add-button">
            {editingId !== null ? 'Update' : 'Add'} Task
          </button>
        </div>
      </form>

      {/* Task List */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks added yet. Add a task to get started!</p>
        ) : (
          <ul>
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <div className="task-content">
                  <span className={`task-name ${task.completion === 100 ? 'completed' : ''}`}>
                    {task.name}
                  </span>
                  <span className={`difficulty-badge ${getDifficultyClass(task.difficulty)}`}>
                    {task.difficulty}
                  </span>
                </div>
                <div className="task-progress">
                  <div className="completion-slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={task.completion}
                      onChange={(e) => handleCompletionChange(task.id, e.target.value)}
                      className="completion-slider"
                      aria-label={`${task.name} completion`}
                      style={{
                        '--completion': `${task.completion}%`,
                        '--difficulty-color': getDifficultyColor(task.difficulty)
                      }}
                    />
                    <span className="completion-value">{task.completion}%</span>
                  </div>
                </div>
                <div className="task-actions">
                  <button 
                    onClick={() => editTask(task)}
                    className="icon-button"
                    aria-label={`Edit task: ${task.name}`}
                    type="button"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="icon-button"
                    aria-label={`Delete task: ${task.name}`}
                    type="button"
                  >
                    🗑️
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ProgressTracker;
