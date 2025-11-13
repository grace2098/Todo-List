import React from "react";
import { useState } from "react";
const Todoitem = ({ todo, onToggle, onRemove, onEdit }) => {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  return (
    <li className={`todo-item ${todo.done ? "done" : ""}`}>
      <label>
        {/* Checkbox reflects and toggles the done state */}
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        {editing ? (
          <>
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
            <button
              onClick={() => {
                onEdit(todo.id, editText); // call parent to update state
                setEditing(false); // exit edit mode
              }}
            >
              Save
            </button>
          </>
        ) : (
          <>
            <span>{todo.text}</span>
            <button onClick={() => setEditing(true)}>✎</button>
          </>
        )}
        {/* Show the todo text */}
      </label>

      {/* Button calls parent remove function */}
      <button onClick={() => onRemove(todo.id)} className="remove">
        ✕
      </button>
    </li>
  );
};

export default Todoitem;
