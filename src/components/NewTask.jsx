
import "./NewTask.css";

function NewTask() {
  return (
    <section className="new-task">
      <form>
        <input
          type="text"
          placeholder="What needs to get done?"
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
