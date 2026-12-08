
import { useState } from "react";

import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import NewTask from "./components/NewTask";
import TaskFilters from "./components/TaskFilters";
import TasksList from "./components/TasksList";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTask = (title) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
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

  const deleteTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  };

  const totalTasks = tasks.length;

  const activeTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  let filteredTasks = tasks;

  if (filter === "active") {
    filteredTasks = tasks.filter(
      (task) => !task.completed
    );
  }

  if (filter === "completed") {
    filteredTasks = tasks.filter(
      (task) => task.completed
    );
  }

  return (
    <>
      <Header />

      <main className="dashboard">
        <TaskStats
          totalTasks={totalTasks}
          activeTasks={activeTasks}
          completedTasks={completedTasks}
        />

        <NewTask addTask={addTask} />

        <TaskFilters
          filter={filter}
          setFilter={setFilter}
        />

        <TasksList
          tasks={filteredTasks}
          filter={filter}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      </main>
    </>
  );
}

export default App;
