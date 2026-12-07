import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import NewTask from "./components/NewTask";

function App() {
  return (
    <>
      <Header />
      <main>
        <TaskStats />
        <NewTask />
      </main>
    </>
  );
}

export default App;
