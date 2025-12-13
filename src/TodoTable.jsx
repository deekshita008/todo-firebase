import React, { useMemo } from "react";
import TodoRow from "./TodoRow.jsx";

/**
 * TodoTable
 * - Receives todos and callbacks as props
 * - Uses useMemo to memoize the rows list so it only re-computes when dependencies change
 */
export default function TodoTable({ todos, onUpdate, onDelete }) {
  const rows = useMemo(() => {
    return todos.map((todo) => (
      <TodoRow
        key={todo.id}
        todo={todo}
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    ));
  }, [todos, onUpdate, onDelete]);

  if (!todos.length) {
    return <p className="empty">No todos — add one above.</p>;
  }

  return (
    <table className="todo-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <th style={{ width: 180 }}>Actions</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}
