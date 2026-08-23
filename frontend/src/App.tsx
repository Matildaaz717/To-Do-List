import { useEffect, useState, FormEvent } from "react";
import { Todo } from "./types";
import { fetchTodos, addTodo, toggleTodo, removeTodo } from "./api";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      setLoading(true);
      const data = await fetchTodos();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError("No se pudo conectar con el backend");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const newTodo = await addTodo(title.trim());
    setTodos((prev) => [...prev, newTodo]);
    setTitle("");
  }

  async function handleToggle(todo: Todo) {
    const updated = await toggleTodo(todo.id, !todo.completed);
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id: string) {
    await removeTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="container">
      <div className="instance-badge">
        {window.APP_LABEL ?? "app"} · credencial: {window.APP_INSTANCE_ID ?? "???"}
      </div>
      <h1>Todo List</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Nueva tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      {loading && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo)}
              />
              {todo.title}
            </label>
            <button onClick={() => handleDelete(todo.id)}>✕</button>
          </li>
        ))}
      </ul>

      {!loading && todos.length === 0 && <p>No hay tareas todavía.</p>}
    </div>
  );
}
