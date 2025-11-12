import React from 'react'
import TodoItem from '../components/Todoitem';


const Todolist = ({ todo, onToggle, onRemove }) => {

     if (todo.length === 0) {
    return <p className="empty">No todos yet — add one! 🌸</p>
  }

  // Map = loop through each todo and render a <TodoItem>
  return (
    <ul className="todo-list">
      {todo.map(todo => (
        <TodoItem
          key={todo.id}       // important unique key for React
          todo={todo}         // pass the todo object
          onToggle={onToggle} // pass toggle handler
          onRemove={onRemove} // pass remove handler
        />
      ))}
    </ul>
  )
}

export default Todolist


