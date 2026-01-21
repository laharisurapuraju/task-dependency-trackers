import { useEffect, useRef, useState } from 'react';
import './App.css';


const API = 'http://127.0.0.1:8000/api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTask, setSelectedTask] = useState('');
  const [dependency, setDependency] = useState('');
  const [message, setMessage] = useState('');
  const canvasRef = useRef(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      setTimeout(drawGraph, 100);
    }
  }, [tasks]);

  const fetchTasks = async () => {
    const res = await fetch(`${API}/tasks/`);
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!title) return alert('Title required');

    await fetch(`${API}/tasks/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });

    setTitle('');
    setDescription('');
    fetchTasks();
  };

  const addDependency = async () => {
    if (!selectedTask || !dependency) {
      setMessage('Select both task and dependency');
      return;
    }

    const res = await fetch(
      `${API}/tasks/${selectedTask}/dependencies/`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ depends_on_id: dependency })
      }
    );

    const data = await res.json();
    setMessage(res.ok ? 'Dependency added' : data.error);
    fetchTasks();
  };

  const statusColor = (status) => ({
    pending: '#9ca3af',
    in_progress: '#3b82f6',
    completed: '#22c55e',
    blocked: '#ef4444'
  })[status];

  const drawArrow = (ctx, fromX, fromY, toX, toY) => {
    const headLength = 12;
    const angle = Math.atan2(toY - fromY, toX - fromX);

    ctx.strokeStyle = '#111';
    ctx.fillStyle = '#111';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(
      toX - headLength * Math.cos(angle - Math.PI / 6),
      toY - headLength * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      toX - headLength * Math.cos(angle + Math.PI / 6),
      toY - headLength * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();
  };

  const drawGraph = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const spacingX = 150;
    const spacingY = 120;
    const positions = {};

    // 1️⃣ Calculate positions
    tasks.forEach((task, i) => {
      positions[task.id] = {
        x: 100 + (i % 4) * spacingX,
        y: 80 + Math.floor(i / 4) * spacingY
      };
    });

    // 2️⃣ Draw nodes FIRST
    tasks.forEach(task => {
      const { x, y } = positions[task.id];

      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fillStyle = statusColor(task.status);
      ctx.fill();
      ctx.stroke();

ctx.font = 'bold 14px Inter, Segoe UI';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillStyle = '#e5e7eb';
ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
ctx.shadowBlur = 8;
ctx.fillText(task.title, x, y + 45);
ctx.shadowBlur = 0;

    });

    // 3️⃣ Draw arrows AFTER nodes
   tasks.forEach(task => {
  if (!task.dependencies || task.dependencies.length === 0) return;

  task.dependencies.forEach(dep => {
    const from = positions[task.id];
    const to = positions[dep];

    if (!from || !to) return;

    ctx.strokeStyle = '#94a3b8';   // visible on dark bg
    ctx.fillStyle = '#94a3b8';

    drawArrow(ctx, from.x, from.y, to.x, to.y);
  });
});

  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Dependency Tracker</h1>

      <h2>Add Task</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      /><br />
      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      /><br />
      <button onClick={addTask}>Add Task</button>

      <h2>Add Dependency</h2>
      <select onChange={e => setSelectedTask(e.target.value)}>
        <option value="">Select Task</option>
        {tasks.map(t => (
          <option key={t.id} value={t.id}>{t.title}</option>
        ))}
      </select>

      <select onChange={e => setDependency(e.target.value)}>
        <option value="">Depends On</option>
        {tasks.map(t => (
          <option key={t.id} value={t.id}>{t.title}</option>
        ))}
      </select>

      <button onClick={addDependency}>Add Dependency</button>
      {message && <p>{message}</p>}

      <h2>Dependency Graph</h2>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        style={{ border: '1px solid #ccc' }}
      />

      <h2>Tasks</h2>
      {tasks.map(task => (
        <div
  key={task.id}
  className={`task-item status-${task.status}`}
>
  <b>{task.title}</b> ({task.status})
</div>

      ))}
    </div>
  );
}
