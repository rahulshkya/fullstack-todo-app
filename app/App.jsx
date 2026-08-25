import "./static/app.css";
import { useState, useEffect } from "react";
import React from "react";
import Login from "./routes/login";
import Signup from "./routes/Signup";


function MyButton() {
  return <button>I'm a button</button>;
}

function App() {
  console.log("LOGIN:", Login);
console.log("SIGNUP:", Signup);
  const [screen, setScreen] = useState("login");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleClick(e) {
    e.preventDefault();
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  }

  return (
    <div className="App">
      {/* 1. LOGIN SCREEN */}
      {screen === "login" && (
        <Login
          onLogin={() => setScreen("todo")}
          onSwitchToSignup={() => setScreen("signup")}
        />
      )}

      {/* 2. SIGNUP SCREEN */}
      {screen === "signup" && (
        <Signup
          onSignupSuccess={() => setScreen("todo")}
          onSwitchToLogin={() => setScreen("login")}
        />
      )}

      {/* 3. TODO APP SCREEN */}
      {screen === "todo" && (
        <div className="todo-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1>This is Todo App</h1>
            <button onClick={() => setScreen("login")}>Logout</button>
          </div>

          <div>
            <form className="task-form" onSubmit={handleClick}>
              <label htmlFor="task">Task:</label>
              <input
                id="task"
                type="text"
                value={task}
                placeholder="Enter your task"
                onChange={(e) => setTask(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Add Task
              </button>
            </form>

            <ul>
              {tasks.map((t, index) => (
                <li key={index}>
                  {t}{" "}
                  <button
                    onClick={() => {
                      const updatedTasks = tasks.filter((_, i) => i !== index);
                      setTasks(updatedTasks);
                    }}
                  >
                    Delete
                  </button>{" "}
                  <button
                    onClick={() => {
                      const updatedTask = prompt("Update task:", t);
                      if (updatedTask !== null && updatedTask.trim() !== "") {
                        const updatedTasks = tasks.map((task, i) =>
                          i === index ? updatedTask : task
                        );
                        setTasks(updatedTasks);
                      }
                    }}
                  >
                    Update
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;