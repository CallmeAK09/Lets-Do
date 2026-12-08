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
        title,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  return (
    <>
      <Header />

      <main className="dashboard">
        <TaskStats tasks={tasks} />
        <NewTask addTask={addTask} />
        <TaskFilters />
        <TasksList tasks={tasks} />
      </main>
    </>
  );
}

export default App;