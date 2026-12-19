import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Learn JSX & Components', done: true },
    { id: 2, label: 'Practice useState & Events', done: false },
  ]);
  const [draft, setDraft] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, { id: Date.now(), label: trimmed, done: false }]);
    setDraft('');
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <main style={{ maxWidth: 640, margin: '3rem auto', padding: '0 1rem', textAlign: 'left' }}>
      <h1>React Course Practice App</h1>
      <section style={{ marginTop: '1.5rem' }}>
        <h2>Interactive Counter</h2>
        <button type="button" className="counter" onClick={() => setCount((c) => c + 1)}>
          Count is {count}
        </button>
        <button
          type="button"
          className="counter"
          style={{ marginLeft: '0.5rem' }}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Study Checklist</h2>
        <form onSubmit={addTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a React topic..."
            style={{ flex: 1, padding: '0.5rem' }}
          />
          <button type="submit" className="counter">Add</button>
        </form>
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginBottom: '0.4rem' }}>
              <label style={{ cursor: 'pointer', textDecoration: task.done ? 'line-through' : 'none' }}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  style={{ marginRight: '0.5rem' }}
                />
                {task.label}
              </label>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
