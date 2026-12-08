import "./TasksList.css";

function TasksList({ tasks, filter, toggleTask, deleteTask }) {
    const emptyMessage = {
    all: "No tasks yet. Add your first task!",
    active: "You're all caught up!",
    completed: "No completed tasks yet.",
    };
    
  return (
    <section className="tasks-list">
        <h2>My Tasks</h2>

        <div className="tasks-container">
        {tasks.length === 0 ? (
            <p className="empty-message">
            {emptyMessage[filter]}
            </p>
        ) : (
            tasks.map((task) => (
            <div
                className={`task-item ${task.completed ? "completed" : ""}`}
                key={task.id}
            >
                <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                />

                <p>{task.title}</p>

                <button
                type="button"
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                >
                <span className="delete-icon">&#128465;</span>
                Delete
                </button>
            </div>
            ))
        )}
        </div>
    </section>
    );
}

export default TasksList;
