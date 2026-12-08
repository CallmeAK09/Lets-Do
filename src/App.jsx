import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import NewTask from "./components/NewTask";
import TaskFilters from "./components/TaskFilters";
import TasksList from "./components/TasksList";
import "./App.css";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (title) => {
    const newTask = {
      id: crypto.randomUUID(),
      title: title,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  const toggleTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <>
      <Header />

      <main className="dashboard">
        <TaskStats tasks={tasks} />
        <NewTask addTask={addTask} />
        <TaskFilters />
        <TasksList tasks={tasks} toggleTask={toggleTask} />
      </main>
    </>
  );
}

export default App;