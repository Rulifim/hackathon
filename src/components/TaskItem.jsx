// src/components/TaskItem.jsx
export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task ${task.completed ? "done" : ""}`}>
      <span>{task.text}</span>
      <div className="actions">
        <button onClick={() => onToggle(task.id)}>✔</button>
        <button onClick={() => onDelete(task.id)}>✖</button>
      </div>
    </div>
  );
}
