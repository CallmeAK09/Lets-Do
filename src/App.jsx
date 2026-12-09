
import { useState, useEffect } from "react";

import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import NewTask from "./components/NewTask";
import TaskFilters from "./components/TaskFilters";
import TasksList from "./components/TasksList";
import Pagination from "./components/Pagination";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const tasksPerPage = 5;

  const addTask = (title) => {
    const normalizedTitle = title.trim().toLowerCase();

    const isDuplicate = tasks.some(
      (task) =>
        !task.completed &&
        task.title.trim().toLowerCase() === normalizedTitle
    );

    if (isDuplicate) {
      return false;
    }

    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);

    return true;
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

  const totalPages = Math.ceil(
    filteredTasks.length / tasksPerPage
  );

  const showPagination =
    filter !== "completed" && totalPages > 0;

  const startIndex = (currentPage - 1) * tasksPerPage;

  const paginatedTasks = filteredTasks.slice(
    startIndex,
    startIndex + tasksPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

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
          setFilter={(newFilter) => {
            setFilter(newFilter);
            setCurrentPage(1);
          }}
        />

        <TasksList
          tasks={paginatedTasks}
          filter={filter}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

        {showPagination && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>
    </>
  );
}

export default App;
