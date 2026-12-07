import { useState } from "react";

// Child component: a single task row
// Props: task (object), onToggle (function), onDelete (function)
function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.done ? "done" : ""}>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span>{task.text}</span>
      </label>
      <button className="delete" onClick={() => onDelete(task.id)}>
        ✕
      </button>
    </li>
  );
}

// Child component: renders the list of tasks
// Props: tasks (array), onToggle (function), onDelete (function)
function TodoList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

// Child component: the add-task form
// Props: onAdd (function) - called with the new task text
function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button type="submit">Add</button>
    </form>
  );
}

// Parent component: owns the state array
function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React basics", done: false },
  ]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>My Todo List</h1>
      <TodoForm onAdd={addTask} />
      <TodoList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      <p className="count">
        {remaining} of {tasks.length} remaining
      </p>
    </main>
  );
}

export default App;
