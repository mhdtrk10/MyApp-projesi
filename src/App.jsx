import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./styles/app.css";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "React öğren", completed: false },
    { id: 2, text: "Todo uygulaması yap", completed: false },
    { id: 3, text: "Proje tamamla", completed: false },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  // Yeni todo ekle
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  // Todo sil
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Düzenleme başlat
  const handleStartEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  // Düzenlemeyi kaydet
  const handleSaveEdit = (id) => {
    if (editText.trim()) {
      setTodos(
        todos.map((todo) => (todo.id === id ? { ...todo, text: editText } : todo))
      );
      setEditingId(null);
      setEditText("");
    }
  };

  // Düzenlemesı iptal et
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  // Tamamlandı işaretini değiştir
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Filtrelenmiş todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true;
  });

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">📝 MyApp</h1>
        <TodoForm onAddTodo={handleAddTodo} />
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            📋 Tümü ({todos.length})
          </button>
          <button
            className={`filter-btn ${filter === "incomplete" ? "active" : ""}`}
            onClick={() => setFilter("incomplete")}
          >
            🔄 Beklemede ({todos.filter((t) => !t.completed).length})
          </button>
          <button
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            ✓ Tamamlanan ({todos.filter((t) => t.completed).length})
          </button>
        </div>
        <TodoList
          todos={filteredTodos}
          editingId={editingId}
          editText={editText}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={handleCancelEdit}
          onDeleteTodo={handleDeleteTodo}
          onToggleComplete={handleToggleComplete}
          onEditTextChange={setEditText}
        />
      </div>
    </div>
  );
}
