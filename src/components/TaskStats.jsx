
import "./TaskStats.css";

function TaskStats() {
  return (
    <section className="task-stats">

      <h1 className="stats-heading">My Tasks</h1>
      
      <div className="stat-card">
        <h2>12</h2>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h2>8</h2>
        <p>Active Tasks</p>
      </div>

      <div className="stat-card">
        <h2>4</h2>
        <p>Completed Tasks</p>
      </div>
    </section>
  );
}

export default TaskStats;
