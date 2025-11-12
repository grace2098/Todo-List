import React from "react";
import { useState } from "react";
const Addtodo = ({ onAdd }) => {
  const [text, setText] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(text)
    setText('')
  }
  return (
      <form className="add-todo" onSubmit={handleSubmit}>
      {/* Controlled input: value + onChange */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)} // update local state
        placeholder="Add a new todo..."
      />
      <button type="submit">Add</button>
    </form>
  )
};

export default Addtodo;
