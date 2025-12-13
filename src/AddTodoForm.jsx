import React, { useRef, useState, useEffect } from "react";

/**
 * AddTodoForm
 * - Controlled inputs for title and description
 * - Uses useRef to focus the title input on mount and after add
 * - Calls onAdd({title, desc}) prop
 */
export default function AddTodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    // focus the title input on mount
    titleRef.current?.focus();
    // Example of cleanup: (not strictly needed here) - nothing to cleanup
    return () => {
      // cleanup when component unmounts (no-op here)
    };
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, desc });
    setTitle("");
    setDesc("");
    titleRef.current?.focus(); // focus again after adding
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="input title"
      />
      <input
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Description (optional)"
        className="input desc"
      />
      <button type="submit" className="btn add">Add</button>
    </form>
  );
}
