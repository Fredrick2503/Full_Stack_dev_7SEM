import { useState } from "react";
import "./App.css";

function App() {
  const [title, settitle] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, title: "Task 1", completed: false },
  ]);

  const addTask = (title) => {
    console.log(tasks);
    if (title.trim() === "") return;
    const newTask = {
      id: tasks.length + 1,
      title: title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Add a new task"
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />
        <button
          type="button"
          onClick={(e) => {
            addTask(title);
          }}
        >
          Add
        </button>

        {tasks.map((task) => (
          <div>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) => {
                setTasks(
                  tasks.map((t) =>
                    t.id === task.id
                      ? { ...t, completed: e.target.checked }
                      : t,
                  ),
                );
              }}
            />

            {task.completed ? <s>{task.title}</s> : task.title}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
