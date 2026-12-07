import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import NewTask from "./components/NewTask";
import TaskFilters from "./components/TaskFilters";
import TasksList from "./components/TasksList";

function App() {
  return (
    <>
      <Header />
      <main>
        <TaskStats />
        <NewTask />
        <TaskFilters />
        <TasksList />
      </main>
    </>
  );
}

export default App;
