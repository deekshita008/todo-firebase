import React, { useState } from "react";

/**
 * TodoRow
 * - Displays a todo row
 * - Supports edit mode: inline edit, then save or cancel
 * - Wrapped with React.memo (below) to prevent re-renders unless props change
 */
function TodoRowComponent({ todo, onUpdate, onDelete }) {
  const { id, title, desc } = todo;
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDesc, setEditDesc] = useState(desc);

  function startEdit() {
    setEditTitle(title);
    setEditDesc(desc);
    setIsEditing(true);
  }

  function cancelEdit() {
    setIsEditing(false);
  }

  function saveEdit() {
    const newTitle = editTitle.trim();
    if (!newTitle) return;
    onUpdate(id, { title: newTitle, desc: editDesc.trim() });
    setIsEditing(false);
  }

  return (
    <tr>
      <td>
        {isEditing ? (
          <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
        ) : (
          <span>{title}</span>
        )}
      </td>

      <td>
        {isEditing ? (
          <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
        ) : (
          <span className="muted">{desc}</span>
        )}
      </td>

      <td>
        {isEditing ? (
          <>
            <button className="btn save" onClick={saveEdit}>Save</button>
            <button className="btn cancel" onClick={cancelEdit}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn edit" onClick={startEdit}>Edit</button>
            <button className="btn del" onClick={() => onDelete(id)}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
}

// memoize the row so it only re-renders when its props (todo, onUpdate, onDelete) change
const TodoRow = React.memo(TodoRowComponent);

export default TodoRow;
