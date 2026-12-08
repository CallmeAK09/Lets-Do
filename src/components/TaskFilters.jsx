import "./TaskFilters.css";

function TaskFilters({ filter, setFilter }) {
  return (
    <section className="task-filters">
      <h2>Filter Tasks</h2>

      <div className="filter-buttons">
        <button
          type="button"
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          type="button"
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button
          type="button"
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
    </section>
  );
}

export default TaskFilters;
