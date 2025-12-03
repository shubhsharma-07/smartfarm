'use client'
import React, { useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Water tomatoes', status: 'To Do' },
  { id: 2, title: 'Feed chickens', status: 'In Progress' },
  { id: 3, title: 'Harvest lettuce', status: 'Done' },
];

const columns = [
  { key: 'To Do', label: 'To Do' },
  { key: 'In Progress', label: 'In Progress' },
  { key: 'Done', label: 'Done' },
];

export default function TaskManagementPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');
  const [draggedTask, setDraggedTask] = useState<any>(null);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask.trim(), status: 'To Do' },
    ]);
    setNewTask('');
  };

  const onDragStart = (task: any) => setDraggedTask(task);
  const onDrop = (status: string) => {
    if (!draggedTask) return;
    setTasks(tasks.map(t => t.id === draggedTask.id ? { ...t, status } : t));
    setDraggedTask(null);
  };

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">📅 Task Management</h1>
      <p className="text-gray-600 mb-8">Organize your farm tasks with a Kanban board. Drag and drop tasks between stages.</p>
      <form onSubmit={handleAddTask} className="mb-6 flex gap-2 max-w-md">
        <input
          type="text"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Add</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => (
          <div
            key={col.key}
            className="bg-gray-50 rounded-lg shadow p-4 min-h-[300px] flex flex-col"
            onDragOver={e => e.preventDefault()}
            onDrop={() => onDrop(col.key)}
          >
            <h2 className="text-lg font-bold mb-4 text-green-700">{col.label}</h2>
            <div className="flex-1 space-y-3">
              {tasks.filter(t => t.status === col.key).map(task => (
                <div
                  key={task.id}
                  className="bg-white rounded shadow px-4 py-3 cursor-move border border-gray-200 hover:bg-green-50"
                  draggable
                  onDragStart={() => onDragStart(task)}
                >
                  {task.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
} 