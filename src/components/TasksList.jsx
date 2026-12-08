import "./TasksList.css";

function TasksList({ tasks }) {
  return (
    <section className="tasks-list">
      <h2>My Tasks</h2>

      <div className="tasks-container">
        {tasks.map((task) => (
          <div
            className={`task-item ${task.completed ? "completed" : ""}`}
            key={task.id}
          >
            <input
              type="checkbox"
              checked={task.completed}
              readOnly
            />

            <p>{task.title}</p>

            <button type="button" className="delete-btn">
              <span className="delete-icon">&#128465;</span>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TasksList;
