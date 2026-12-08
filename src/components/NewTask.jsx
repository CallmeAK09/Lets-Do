import { useState } from "react";
import "./NewTask.css";

function NewTask({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    addTask(trimmedTitle);
    setTitle("");
  };

  return (
    <section className="new-task">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="What needs to get done?"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <button type="submit">
          <span>+</span>
          Add Task
        </button>
      </form>
    </section>
  );
}

export default NewTask;