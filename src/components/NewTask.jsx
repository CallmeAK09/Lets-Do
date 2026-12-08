
import { useEffect, useState } from "react";
import "./NewTask.css";

function NewTask({ addTask }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      setError("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [error]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Please enter a task.");
      return;
    }

    const added = addTask(trimmedTitle);

    if (added) {
      setTitle("");
      setError("");
    } else {
      setError("This task already exists!");
    }
  };

  const clearInput = () => {
    setTitle("");
    setError("");
  };

  return (
    <section className="new-task">
      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="What needs to get done?"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setError("");
            }}
          />

          {title && (
            <button
              type="button"
              className="clear-input-btn"
              onClick={clearInput}
              aria-label="Clear input"
            >
              ×
            </button>
          )}

          {error && <p className="error-message">{error}</p>}
        </div>

        <button type="submit">
          <span>+</span>
          Add Task
        </button>
      </form>
    </section>
  );
}

export default NewTask;
