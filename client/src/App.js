import React, { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:3001/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editError, setEditError] = useState("");

  // Filter state
  const [filter, setFilter] = useState("all"); // all | active | done

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API);
      if (!res.ok) throw new Error("Failed to load todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim()) {
      setFormError("Title is required.");
      return;
    }
    if (title.trim().length < 2) {
      setFormError("Title must be at least 2 characters.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim() }),
      });
      if (!res.ok) throw new Error("Failed to create todo");
      const newTodo = await res.json();
      setTodos((prev) => [newTodo, ...prev]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleDone = async (id) => {
    // Optimistic update
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? { ...t, done: !t.done } : t))
    );
    try {
      const res = await fetch(`${API}/${id}/done`, { method: "PATCH" });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch {
      // Revert on failure
      setTodos((prev) =>
        prev.map((t) => (t._id === id ? { ...t, done: !t.done } : t))
      );
      setError("Failed to update todo status.");
    }
  };

  const handleDelete = async (id) => {
    // Optimistic update
    const removed = todos.find((t) => t._id === id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
    } catch {
      setTodos((prev) => [removed, ...prev]);
      setError("Failed to delete todo.");
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
    setEditError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditError("");
  };

  const handleSaveEdit = async (id) => {
    setEditError("");
    if (!editTitle.trim()) {
      setEditError("Title cannot be empty.");
      return;
    }
    if (editTitle.trim().length < 2) {
      setEditError("Title must be at least 2 characters.");
      return;
    }

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed to update todo");
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingId(null);
    } catch (err) {
      setEditError(err.message);
    }
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;
  const totalCount = todos.length;

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-top">
            <h1 className="logo">
              <span className="logo-accent">✓</span> Taskflow
            </h1>
            <div className="stats">
              <span className="stat">
                <strong>{doneCount}</strong> done
              </span>
              <span className="stat-sep">/</span>
              <span className="stat">
                <strong>{totalCount}</strong> total
              </span>
            </div>
          </div>
          {totalCount > 0 && (
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(doneCount / totalCount) * 100}%` }}
              />
            </div>
          )}
        </header>

        {/* Create Form */}
        <section className="form-section">
          <form onSubmit={handleCreate} className="todo-form" noValidate>
            <div className="form-fields">
              <div className="field-group">
                <input
                  className={`input ${formError && !title.trim() ? "input-error" : ""}`}
                  type="text"
                  placeholder="What needs to be done?"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (formError) setFormError("");
                  }}
                  maxLength={100}
                  disabled={submitting}
                />
                <textarea
                  className="input textarea"
                  placeholder="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={500}
                  disabled={submitting}
                  rows={2}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="spinner" />
                ) : (
                  <>
                    <span className="btn-icon">+</span> Add Task
                  </>
                )}
              </button>
            </div>
            {formError && <p className="form-err">{formError}</p>}
          </form>
        </section>

        {/* Global error */}
        {error && (
          <div className="alert alert-error">
            <span>⚠ {error}</span>
            <button className="alert-close" onClick={() => setError(null)}>
              ✕
            </button>
          </div>
        )}

        {/* Filter tabs */}
        {todos.length > 0 && (
          <div className="filters">
            {["all", "active", "done"].map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span className="filter-count">
                  {f === "all"
                    ? totalCount
                    : f === "active"
                    ? totalCount - doneCount
                    : doneCount}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Todo List */}
        <main className="todo-list">
          {loading ? (
            <div className="state-box">
              <div className="loader" />
              <p>Loading your tasks…</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="state-box empty">
              <div className="empty-icon">
                {filter === "done" ? "🎉" : filter === "active" ? "✨" : "📋"}
              </div>
              <p className="empty-msg">
                {filter === "done"
                  ? "No completed tasks yet."
                  : filter === "active"
                  ? "All caught up!"
                  : "No tasks yet. Add one above!"}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo._id}
                className={`todo-card ${todo.done ? "todo-done" : ""} ${
                  editingId === todo._id ? "todo-editing" : ""
                }`}
              >
                {editingId === todo._id ? (
                  /* Edit Mode */
                  <div className="edit-mode">
                    <input
                      className={`input ${editError ? "input-error" : ""}`}
                      value={editTitle}
                      onChange={(e) => {
                        setEditTitle(e.target.value);
                        if (editError) setEditError("");
                      }}
                      maxLength={100}
                      autoFocus
                    />
                    <textarea
                      className="input textarea"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      maxLength={500}
                      rows={2}
                      placeholder="Description (optional)"
                    />
                    {editError && <p className="form-err">{editError}</p>}
                    <div className="edit-actions">
                      <button
                        className="btn btn-save"
                        onClick={() => handleSaveEdit(todo._id)}
                      >
                        Save
                      </button>
                      <button className="btn btn-cancel" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* View Mode */
                  <div className="view-mode">
                    <button
                      className={`check-btn ${todo.done ? "checked" : ""}`}
                      onClick={() => handleToggleDone(todo._id)}
                      title={todo.done ? "Mark as active" : "Mark as done"}
                    >
                      {todo.done && <span className="check-mark">✓</span>}
                    </button>
                    <div className="todo-content">
                      <p className="todo-title">{todo.title}</p>
                      {todo.description && (
                        <p className="todo-desc">{todo.description}</p>
                      )}
                      <p className="todo-date">
                        {new Date(todo.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="todo-actions">
                      <button
                        className="icon-btn edit-btn"
                        onClick={() => startEdit(todo)}
                        title="Edit"
                        disabled={todo.done}
                      >
                        ✎
                      </button>
                      <button
                        className="icon-btn delete-btn"
                        onClick={() => handleDelete(todo._id)}
                        title="Delete"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
}

export default App;