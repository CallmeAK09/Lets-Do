import "./TaskStats.css";

function TaskStats({ totalTasks, activeTasks, completedTasks}) {
  return (
    <section className="task-stats">

      <h1 className="stats-heading">My Stats</h1>

      <div className="stat-card">
        <h2>{totalTasks}</h2>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h2>{activeTasks}</h2>
        <p>Active Tasks</p>
      </div>

      <div className="stat-card">
        <h2>{completedTasks}</h2>
        <p>Completed Tasks</p>
      </div>
    </section>
  );
}

export default TaskStats;
