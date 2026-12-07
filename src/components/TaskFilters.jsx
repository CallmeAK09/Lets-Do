
import "./TaskFilters.css";

function TaskFilters() {
  return (
    <section className="task-filters">
      <h2>Filter Tasks</h2>

      <div className="filter-buttons">
        <button type="button" className="filter-btn active">
          All <span>(12)</span>
        </button>

        <button type="button" className="filter-btn">
          Active <span>(8)</span>
        </button>

        <button type="button" className="filter-btn">
          Completed <span>(4)</span>
        </button>
      </div>
    </section>
  );
}

export default TaskFilters;
