import { useState } from "react";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([...tasks, { text: input, done: false }]);
    setInput("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((task, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  return (
    <div className="app">

      <div className="todo-card">
        <h1>Todo App</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Vazifa yozing..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={addTask}>Add</button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li key={index} className={task.done ? "done" : ""}>
              
              <span onClick={() => toggleTask(index)}>
                {task.text}
              </span>

              <button
                className="delete"
                onClick={() => deleteTask(index)}
              >
                X
              </button>

            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default App;