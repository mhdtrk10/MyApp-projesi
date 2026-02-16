export default function TodoList({
  todos,
  editingId,
  editText,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteTodo,
  onToggleComplete,
  onEditTextChange,
}) {
  if (!todos || todos.length === 0) {
    return <p className="empty">📭 Henüz görev yok.</p>;
  }

  return (
    <ul className="list">
      {todos.map((todo) => (
        <li key={todo.id} className={`item ${todo.completed ? "completed" : ""}`}>
          {editingId === todo.id ? (
            <div className="edit-mode">
              <input
                type="text"
                value={editText}
                onChange={(e) => onEditTextChange(e.target.value)}
                className="edit-input"
                autoFocus
              />
              <div className="edit-buttons">
                <button
                  className="button button-save"
                  onClick={() => onSaveEdit(todo.id)}
                >
                  ✓ Kaydet
                </button>
                <button className="button button-cancel" onClick={onCancelEdit}>
                  ✕ İptal
                </button>
              </div>
            </div>
          ) : (
            <div className="view-mode">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggleComplete(todo.id)}
                className="checkbox"
              />
              <span className="todo-text">{todo.text}</span>
              <div className="buttons">
                <button
                  className="button button-edit"
                  onClick={() => onStartEdit(todo.id, todo.text)}
                >
                  ✏️ Düzenle
                </button>
                <button
                  className="button button-delete"
                  onClick={() => onDeleteTodo(todo.id)}
                >
                  🗑️ Sil
                </button>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}