import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import NewTask from "./components/NewTask";
import TasksList from "./components/TasksList";

function App() {
  return (
    <>
      <Header />
      <main>
        <TaskStats />
        <NewTask />
        <TasksList />
      </main>
    </>
  );
}

export default App;
