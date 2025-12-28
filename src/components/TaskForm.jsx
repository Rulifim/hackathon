// src/components/TaskForm.jsx
import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text);
    setText("");
  };

  return (
    <form className="task-form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Новая задача..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button>Добавить</button>
    </form>
  );
}
