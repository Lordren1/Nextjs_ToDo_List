"use client";

import { useState } from "react";
import { Task } from "@/types/todo";

interface TodoProps extends Task {
  toggleTaskCompleted: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, newName: string) => void;
}

function Todo({
  id,
  name,
  completed,
  editTask,
  toggleTaskCompleted,
  deleteTask,
}: TodoProps) {
  const [isEditing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    editTask(id, newName);
    setNewName("");
    setEditing(false);
  }

  const editingTemplate = (
    <form className="stack-small" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="todo-label" htmlFor={id}>
          New name for {name}
        </label>

        <input
          id={id}
          className="todo-text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
      </div>

      <div className="btn-group">
        <button
          type="button"
          className="btn todo-cancel"
          onClick={() => setEditing(false)}
        >
          Cancel
        </button>

        <button type="submit" className="btn btn__primary todo-edit">
          Save
        </button>
      </div>
    </form>
  );

  const viewTemplate = (
    <div className="stack-small">
      <div className="c-cb">
        <input
          id={id}
          type="checkbox"
          defaultChecked={completed}
          onChange={() => toggleTaskCompleted(id)}
        />

        <label htmlFor={id} className="todo-label">
          {name}
        </label>
      </div>

      <div className="btn-group">
        <button className="btn" onClick={() => setEditing(true)}>
          Edit
        </button>

        <button className="btn btn__danger" onClick={() => deleteTask(id)}>
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <li className="todo stack-small">
      {isEditing ? editingTemplate : viewTemplate}
    </li>
  );
}

export default Todo;
