import React from 'react'

const Todoitem = ({ todo, onToggle, onRemove}) => {
  return (
     <li className={`todo-item ${todo.done ? 'done' : ''}`}>
      <label>
        {/* Checkbox reflects and toggles the done state */}
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        {/* Show the todo text */}
        <span>{todo.text}</span>
      </label>

      {/* Button calls parent remove function */}
      <button onClick={() => onRemove(todo.id)} className="remove">
        ✕
      </button>
    </li>
  )
}

export default Todoitem
