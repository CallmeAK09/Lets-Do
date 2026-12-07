
import "./TasksList.css";

function TasksList() {
  return (
    <section className="tasks-list">
      <h2>My Tasks</h2>

      <div className="tasks-container">
        <div className="task-item">
          <input type="checkbox" />
          <p>Learn React fundamentals</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item completed">
          <input type="checkbox" defaultChecked />
          <p>Complete HTML and CSS</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Build a Todo application</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Practice JavaScript</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Learn CSS Grid</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Understand React components</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item completed">
          <input type="checkbox" defaultChecked />
          <p>Set up Vite project structure</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Learn React state and hooks</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item completed">
          <input type="checkbox" defaultChecked />
          <p>Design responsive dashboard layout</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Implement task filtering logic</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item completed">
          <input type="checkbox" defaultChecked />
          <p>Style interactive checkboxes</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>

        <div className="task-item">
          <input type="checkbox" />
          <p>Add pagination for task list</p>
          <button type="button" className="delete-btn">
            <span className="delete-icon">&#128465;</span>
            Delete
          </button>
        </div>
      </div>
    </section>
  );
}

export default TasksList;
